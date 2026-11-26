/** @jsx jsx */
import { React, jsx, type ImmutableArray } from "jimu-core"
import { type AllWidgetSettingProps } from "jimu-for-builder"
import {
  MapWidgetSelector,
  SettingRow,
  SettingSection
} from "jimu-ui/advanced/setting-components"

export default function Setting (props: AllWidgetSettingProps<any>) {

  const onMapWidgetSelected = (useMapWidgetIds: string[]) => {
    props.onSettingChange({
      id: props.id,
      useMapWidgetIds: useMapWidgetIds as unknown as ImmutableArray<string>
    })
  }

  return (
    <div className='widget-setting-custom-widget-base'>
      <SettingSection title='ソース' role='group' aria-label='ソース'>
        <SettingRow label='マップ ウィジェットの選択' />
        <SettingRow>
          <MapWidgetSelector
            useMapWidgetIds={props.useMapWidgetIds}
            onSelect={onMapWidgetSelected}
          />
        </SettingRow>
      </SettingSection>
    </div>
  )
}
