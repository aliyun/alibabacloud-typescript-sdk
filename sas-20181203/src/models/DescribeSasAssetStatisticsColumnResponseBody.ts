// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasAssetStatisticsColumnResponseBody extends $dara.Model {
  /**
   * @remarks
   * Zhu Meng
   * 
   * @example
   * FA04081D-25A1-486C-822A-61108E85B3BD
   */
  requestId?: string;
  /**
   * @remarks
   * Queries asset details based on the displayed columns on the Server(s) tab. The detailed information includes the server information, tag, VPC, operating system, and region.
   * 
   * @example
   * ServerInfo,tag,vpc,os,region
   */
  statisticsColumn?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      statisticsColumn: 'StatisticsColumn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      statisticsColumn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

