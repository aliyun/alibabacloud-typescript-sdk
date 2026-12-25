// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTraceInfoNodeRequest extends $dara.Model {
  /**
   * @remarks
   * The event name.
   * 
   * > For more information about how to obtain this parameter, see [DescribeSuspEvents](~~DescribeSuspEvents~~).
   * 
   * @example
   * WEBSHELL
   */
  eventName?: string;
  /**
   * @remarks
   * The source identifier of the request. The value is fixed as sas.
   * 
   * This parameter is required.
   * 
   * @example
   * sas
   */
  from?: string;
  /**
   * @remarks
   * The time when the event was first detected. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1635978934000
   */
  incidentTime?: number;
  /**
   * @remarks
   * Specifies the language for the request and response messages. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 127.0.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The vertex type. You can obtain the value by calling the [DescribeTraceInfoDetail](~~DescribeTraceInfoDetail~~) operation. Valid values:
   * - **SAS_ASSET**: server asset. In this case, VertexId is the server UUID, which you can obtain by calling the DescribeCloudCenterInstances operation. If no security events exist in the account, you can also use this operation to obtain the VertexId.
   * 
   * This parameter is required.
   * 
   * @example
   * SAS_ASSET
   */
  type?: string;
  /**
   * @remarks
   * The UUID of the server to query. You can obtain the value by calling the [DescribeSuspEvents](~~DescribeSuspEvents~~) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 6f346617-eef9-45e6-b6d1-946xxxxxxxx
   */
  uuid?: string;
  /**
   * @remarks
   * The vertex ID.
   * 
   * If Type is set to SAS_ASSET, specify the server UUID and ensure that it is consistent with the Uuid parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 03da4e2350a3eb50cd25a18cexxxxxxx
   */
  vertexId?: string;
  static names(): { [key: string]: string } {
    return {
      eventName: 'EventName',
      from: 'From',
      incidentTime: 'IncidentTime',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
      uuid: 'Uuid',
      vertexId: 'VertexId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventName: 'string',
      from: 'string',
      incidentTime: 'number',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      type: 'string',
      uuid: 'string',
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

