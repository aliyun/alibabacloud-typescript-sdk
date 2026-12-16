// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ItemsEngineConfigsValue } from "./ItemsEngineConfigsValue";


export class DescribeModelClassListResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The code of the model deployment specification.
   * 
   * @example
   * polar.pg.g8.2xlarge.gu2050
   */
  classCode?: string;
  /**
   * @remarks
   * The number of CPU cores for the specification.
   * 
   * @example
   * 8
   */
  cpu?: number;
  /**
   * @remarks
   * The default model capacity of the specification.
   * 
   * @example
   * 1000
   */
  defaultCapacity?: number;
  /**
   * @remarks
   * The default inference engine used for the specification.
   * 
   * @example
   * sglang
   */
  defaultEngine?: string;
  /**
   * @remarks
   * The startup configurations indexed by inference engine name.
   */
  engineConfigs?: { [key: string]: ItemsEngineConfigsValue };
  /**
   * @remarks
   * The hourly price converted by dividing the discounted monthly subscription price by 720, in CNY. This parameter is an empty string if the price inquiry is unavailable.
   * 
   * @example
   * 28.75
   */
  hourlyConvertedPrice?: string;
  /**
   * @remarks
   * The memory size of the specification, in GB.
   * 
   * @example
   * 32
   */
  memoryClass?: number;
  /**
   * @remarks
   * The discounted monthly subscription price of the specification for the customer, in CNY. This parameter is an empty string if the price inquiry is unavailable.
   * 
   * @example
   * 20700.00
   */
  monthlyDiscountPrice?: string;
  /**
   * @remarks
   * The original monthly subscription price of the specification, in CNY. This parameter is an empty string if the price inquiry is unavailable.
   * 
   * @example
   * 20700.00
   */
  monthlyOriginalPrice?: string;
  /**
   * @remarks
   * The list of inference engines supported by the specification.
   */
  supportedEngines?: string[];
  static names(): { [key: string]: string } {
    return {
      classCode: 'ClassCode',
      cpu: 'Cpu',
      defaultCapacity: 'DefaultCapacity',
      defaultEngine: 'DefaultEngine',
      engineConfigs: 'EngineConfigs',
      hourlyConvertedPrice: 'HourlyConvertedPrice',
      memoryClass: 'MemoryClass',
      monthlyDiscountPrice: 'MonthlyDiscountPrice',
      monthlyOriginalPrice: 'MonthlyOriginalPrice',
      supportedEngines: 'SupportedEngines',
    };
  }

  static types(): { [key: string]: any } {
    return {
      classCode: 'string',
      cpu: 'number',
      defaultCapacity: 'number',
      defaultEngine: 'string',
      engineConfigs: { 'type': 'map', 'keyType': 'string', 'valueType': ItemsEngineConfigsValue },
      hourlyConvertedPrice: 'string',
      memoryClass: 'number',
      monthlyDiscountPrice: 'string',
      monthlyOriginalPrice: 'string',
      supportedEngines: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.engineConfigs) {
      $dara.Model.validateMap(this.engineConfigs);
    }
    if(Array.isArray(this.supportedEngines)) {
      $dara.Model.validateArray(this.supportedEngines);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeModelClassListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of available model specifications.
   */
  items?: DescribeModelClassListResponseBodyItems[];
  /**
   * @remarks
   * The ID of the queried region.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E2E-REQUEST-ID
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      regionId: 'RegionId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': DescribeModelClassListResponseBodyItems },
      regionId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

