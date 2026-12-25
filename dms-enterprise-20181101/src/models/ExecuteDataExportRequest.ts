// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteDataExportRequest extends $dara.Model {
  /**
   * @remarks
   * The execution parameters:
   * 
   * ```json
   * {
   *   "mode" : "FAST",  // The data export mode. Default value: FAST. NORMAL allows interruptions.
   *   "encoding" : "UTF8",  // The encoding format.
   *   "startTime" : "2022-12-22 00:00:00",  // The start time of the export.
   *   "transaction" : false,    // Specifies whether to enable transactions.
   *   "fileType" : "SQL"    // The export format.
   * }
   * ```
   * 
   * > In addition to the values shown in the preceding example, mode, encoding, and fileType also support the following values:
   * >- mode: NORMAL.
   * >- encoding: UTF8MB4, GB2312, ISO_8859_1, GBK, LATAIN1, and CP1252.
   * >- fileType: XLSX, CSV, JSON, and TXT.
   * 
   * @example
   * {    "fileType": "CSV",    "encoding": ""  }
   */
  actionDetail?: { [key: string]: any };
  /**
   * @remarks
   * The ticket ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  orderId?: number;
  /**
   * @remarks
   * The Alibaba Cloud account UID of the user who actually calls the API. <props="china">For more information, see [Specify the API caller](https://help.aliyun.com/document_detail/2835451.html).
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The tenant ID.
   * > To obtain the tenant ID, move the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * -1
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      actionDetail: 'ActionDetail',
      orderId: 'OrderId',
      realLoginUserUid: 'RealLoginUserUid',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      orderId: 'number',
      realLoginUserUid: 'string',
      tid: 'number',
    };
  }

  validate() {
    if(this.actionDetail) {
      $dara.Model.validateMap(this.actionDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

