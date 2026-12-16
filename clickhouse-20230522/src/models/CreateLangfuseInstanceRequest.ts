// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLangfuseInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the ApsaraDB for ClickHouse instance. Both Community Edition and Enterprise Edition are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * cc-****
   */
  clickHouseInstanceId?: string;
  /**
   * @remarks
   * The type of the ApsaraDB for ClickHouse instance. Both Community Edition and Enterprise Edition are supported.
   * 
   * @example
   * enterprise
   */
  clickHouseInstanceType?: string;
  /**
   * @remarks
   * The idempotence parameter.
   * 
   * @example
   * E3872AD5-EC4A-45F8-B445-F*******
   */
  clientToken?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      clickHouseInstanceId: 'ClickHouseInstanceId',
      clickHouseInstanceType: 'ClickHouseInstanceType',
      clientToken: 'ClientToken',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clickHouseInstanceId: 'string',
      clickHouseInstanceType: 'string',
      clientToken: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

