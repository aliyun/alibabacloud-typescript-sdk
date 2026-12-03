// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetConnectorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the connector. You can obtain the ID in the [Model Studio console](https://bailian.console.aliyun.com/cn-beijing/?tab=app#/connector/list).
   * 
   * @example
   * conn_file_xxxx
   */
  connectorId?: string;
  /**
   * @remarks
   * The exact name of the connector to query.
   * 
   * @example
   * SampleConnector
   */
  connectorName?: string;
  static names(): { [key: string]: string } {
    return {
      connectorId: 'ConnectorId',
      connectorName: 'ConnectorName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectorId: 'string',
      connectorName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

