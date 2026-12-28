// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSearchConditionResponseBodyConditionList extends $dara.Model {
  /**
   * @remarks
   * The type of the filter condition. Valid values:
   * 
   * - **system**: the default filter condition provided by the system.
   * - **user**: the custom filter condition.
   * 
   * @example
   * system
   */
  conditionType?: string;
  /**
   * @remarks
   * The filter conditions. The value is in JSON format and contains the following fields:
   * 
   * - **filterParams**: the filter parameters. The value is in JSON format and contains the following fields:
   *     - **labelKey**: the key to be rendered.
   * 
   *     - **label**: the display name.
   *     - **value**: the value of the filter condition. The value is in JSON format and contains the following fields:
   *         -  **name**: the filter item.
   *         -  **value**: the value of the filter item.
   * - **LogicalExp**: the logical relationship between conditions. Valid values:
   *     - **AND**: the filter conditions are connected by the **AND** operator.
   *     - **OR**: the filter conditions are connected by the **OR** operator.
   * > When **ConditionType** is set to **system**, **labelKey** exists and is used only for internationalization rendering.
   * 
   * @example
   * {\"filterParams\":[{\"labelKey\":\"a|b\",\"value\":\"{\\\"name\\\":\\\"sadsasd\\\",\\\"value\\\":\\\"dasdsdas\\\"}\"}],\"LogicalExp\":\"OR\"}
   */
  filterConditions?: string;
  /**
   * @remarks
   * The name of the filter condition.
   * 
   * @example
   * StopMachine
   */
  name?: string;
  /**
   * @remarks
   * The key of the filter condition name.
   * 
   * @example
   * stop_machine
   */
  nameKey?: string;
  static names(): { [key: string]: string } {
    return {
      conditionType: 'ConditionType',
      filterConditions: 'FilterConditions',
      name: 'Name',
      nameKey: 'NameKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionType: 'string',
      filterConditions: 'string',
      name: 'string',
      nameKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSearchConditionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of filter conditions.
   */
  conditionList?: DescribeSearchConditionResponseBodyConditionList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3AEC47AF-8CFA-485E-AC9A-3A8ABC06EA7F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      conditionList: 'ConditionList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionList: { 'type': 'array', 'itemType': DescribeSearchConditionResponseBodyConditionList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditionList)) {
      $dara.Model.validateArray(this.conditionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

