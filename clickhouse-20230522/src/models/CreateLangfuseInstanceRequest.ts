// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLangfuseInstanceRequestMultiZone extends $dara.Model {
  /**
   * @remarks
   * 该可用区的交换机ID列表，仅支持一个交换机；交换机必须属于源ClickHouse实例的VPC及指定可用区。
   * 
   * @example
   * ["vsw-bp17twg9b01cjz4nw2uyh"]
   */
  vSwitchIds?: string[];
  /**
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vSwitchIds: 'VSwitchIds',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateLangfuseInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the ApsaraDB for ClickHouse instance. Both ApsaraDB for ClickHouse Community Edition and Enterprise Edition are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * cc-****
   */
  clickHouseInstanceId?: string;
  /**
   * @remarks
   * The type of the ApsaraDB for ClickHouse instance. Both ApsaraDB for ClickHouse Community Edition and Enterprise Edition are supported.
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
   * 可选。显式传入时使用完整列表，未传时继承源ClickHouse实例拓扑。支持1至3个不同可用区，每区恰好一个交换机。所有交换机必须属于源ClickHouse实例的VPC及指定可用区，允许与源实例跨可用区。
   */
  multiZone?: CreateLangfuseInstanceRequestMultiZone[];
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
      multiZone: 'MultiZone',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clickHouseInstanceId: 'string',
      clickHouseInstanceType: 'string',
      clientToken: 'string',
      multiZone: { 'type': 'array', 'itemType': CreateLangfuseInstanceRequestMultiZone },
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.multiZone)) {
      $dara.Model.validateArray(this.multiZone);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

