// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGraph4InvestigationOnlineRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert event. You can call the [DescribeSuspEvents](~~DescribeSuspEvents~~) operation to obtain the alert event ID. The value path is data.SuspEvents[index].UniqueInfo.
   * 
   * This parameter is required. If this parameter is not specified, the API returns error code -101.
   * 
   * @example
   * 786fc80896b25422b5324cb6e57bxxxx
   */
  anomalyId?: string;
  /**
   * @remarks
   * The UUID of the asset associated with the alert event. You can call the [DescribeSuspEvents](~~DescribeSuspEvents~~) operation to obtain the asset UUID. The value path is data.SuspEvents[index].Uuid.
   * 
   * This parameter is required. If this parameter is not specified, the API returns error code -101.
   * 
   * @example
   * 3502e4b0-f362-4059-84a2-f47fa2b5exxx
   */
  anomalyUuid?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The namespace of the graph. Set the value to hundun_dc_online.
   * 
   * This parameter is required.
   * 
   * @example
   * hundun_dc_online
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud accounts).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the vertex. You do not need to specify this parameter.
   * 
   * @example
   * 29872354f741b1b044b8a9b4e2ab****
   */
  vertexId?: string;
  static names(): { [key: string]: string } {
    return {
      anomalyId: 'AnomalyId',
      anomalyUuid: 'AnomalyUuid',
      lang: 'Lang',
      namespace: 'Namespace',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vertexId: 'VertexId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anomalyId: 'string',
      anomalyUuid: 'string',
      lang: 'string',
      namespace: 'string',
      resourceDirectoryAccountId: 'number',
      vertexId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

