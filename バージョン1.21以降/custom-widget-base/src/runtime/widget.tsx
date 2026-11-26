/** @jsx jsx */
import { React, jsx, type AllWidgetProps } from "jimu-core"
import { JimuMapViewComponent, type JimuMapView } from "jimu-arcgis"

interface MapInfo {
  componentType: string
  itemTitle: string
}

export default function Widget(props: AllWidgetProps<any>) {
  const [mapInfo, setMapInfo] = React.useState<MapInfo | null>(null)

  const onActiveViewChange = async (activeView: JimuMapView) => {
    if (!activeView) {
      setMapInfo(null)
      return
    }

    await activeView.whenJimuMapViewLoaded()

    const mapComponent = activeView.mapComponent
    const map = mapComponent?.map
    const itemTitle = map?.portalItem?.title ?? 'タイトルを取得できません'
    const componentType = mapComponent?.tagName?.toLowerCase() ?? '不明'

    setMapInfo({ componentType, itemTitle })

  }

  const useMapWidgetId = props.useMapWidgetIds?.[0]

  return (
    <div className='widget-base-map-component jimu-widget p-3'>
      {useMapWidgetId
        ? (
          <JimuMapViewComponent
            useMapWidgetId={useMapWidgetId}
            onActiveViewChange={onActiveViewChange}
          />
        )
        : (
          <p>設定画面でマップ ウィジェットを選択してください。</p>
        )}

      {mapInfo && (
        <div>
          <p><strong>マップ コンポーネント:</strong> {mapInfo.componentType}</p>
          <p><strong>アイテムのタイトル:</strong> {mapInfo.itemTitle}</p>
        </div>
      )}

    </div>
  )
}
