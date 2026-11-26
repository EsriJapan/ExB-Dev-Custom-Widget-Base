# ArcGIS Experience Builder (Developer Edition) カスタム ウィジェットの基本構文

ArcGIS Experience Builder (Developer Edition) で、マップ ウィジェットを参照するカスタム ウィジェットを開発するためのサンプル コードです。

このリポジトリーでは、カスタム ウィジェットの設定パネルから参照先のマップ ウィジェットを選択し、選択したマップ ウィジェットが管理する Web マップまたは Web シーンの情報を取得する基本的な実装を紹介しています。

ArcGIS Experience Builder (Developer Edition) バージョン 1.20 以前とバージョン 1.21 以降とでマップ ウィジェットの参照方法が異なります。  
お使いのバージョンに合ったコードをご使用ください。  
それぞれのバージョンのコードの詳細は ArcGIS 開発者コミュニティ記事をご参照ください。

- バージョン 1.21 以降  
  [マップ コンポーネント対応版 – カスタム ウィジェットの開発を始めるのに役立つベース ウィジェット
(ArcGIS Experience Builder (Developer Edition))](!ダミー!)
- バージョン 1.20 以前  
[カスタム ウィジェットの開発を始めるのに役立つベース ウィジェット（ArcGIS Experience Builder）](https://community.esri.com/ja/discussion/1496949/%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%A0-%E3%82%A6%E3%82%A3%E3%82%B8%E3%82%A7%E3%83%83%E3%83%88%E3%81%AE%E9%96%8B%E7%99%BA%E3%82%92%E5%A7%8B%E3%82%81%E3%82%8B%E3%81%AE%E3%81%AB%E5%BD%B9%E7%AB%8B%E3%81%A4%E3%83%99%E3%83%BC%E3%82%B9-%E3%82%A6%E3%82%A3%E3%82%B8%E3%82%A7%E3%83%83%E3%83%88-arcgis-experience-builder#latest)


# ライセンス
Copyright 2019 Esri Japan Corporation.

Apache License Version 2.0（「本ライセンス」）に基づいてライセンスされます。あなたがこのファイルを使用するためには、本ライセンスに従わなければなりません。 本ライセンスのコピーは下記の場所から入手できます。

[http://www.apache.org/licenses/LICENSE-2.0](http://www.apache.org/licenses/LICENSE-2.0)

適用される法律または書面での同意によって命じられない限り、本ライセンスに基づいて頒布されるソフトウェアは、明示黙示を問わず、いかなる保証も条件もなしに「現状のまま」頒布されます。本ライセンスでの権利と制限を規定した文言については、本ライセンスを参照してください。

ライセンスのコピーは本リポジトリーのライセンス ファイルで利用可能です。