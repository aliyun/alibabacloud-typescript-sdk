// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataConnectorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data connector.
   * 
   * @example
   * dc-d77aa32c703070bf707157bccbc115f1
   */
  dataConnectorId?: string;
  /**
   * @remarks
   * The name of the data connector.
   * 
   * @example
   * SAS-CTDR-2026070210****
   */
  dataConnectorName?: string;
  /**
   * @remarks
   * The language of the returned message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center for threat analysis is located. Select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Select this value if your assets are located in the Chinese mainland or Hong Kong (China).
   * - ap-southeast-1: Select this value if your assets are located outside China.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataConnectorId: 'DataConnectorId',
      dataConnectorName: 'DataConnectorName',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataConnectorId: 'string',
      dataConnectorName: 'string',
      lang: 'string',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

