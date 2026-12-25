// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMappingMarkFields extends $dara.Model {
  /**
   * @remarks
   * The description of the whitelist configuration for precise defense.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether the value of the current whitelisted field can be modified. Valid values:
   * - **CUSTOM**: modifiable
   * - **SYSTEM**: not modifiable
   * 
   * @example
   * CUSTOM
   */
  fillType?: string;
  /**
   * @remarks
   * The maximum length of the value for the whitelist configuration of precise defense.
   * 
   * @example
   * 2048
   */
  maxLength?: number;
  /**
   * @remarks
   * The minimum length of the value for the whitelist configuration of precise defense.
   * 
   * @example
   * 1024
   */
  minLength?: number;
  /**
   * @remarks
   * The name of the field that can be whitelisted for precise defense.
   * 
   * @example
   * pid
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the parameter is required. Valid values:
   * - **true**: required
   * - **false**: not required
   * 
   * @example
   * true
   */
  required?: boolean;
  /**
   * @remarks
   * The display name of the field to be whitelisted in the whitelist rule.
   * 
   * @example
   * pid
   */
  showName?: string;
  /**
   * @remarks
   * The display name of the field that can be whitelisted for precise defense.
   * 
   * @example
   * 1791
   */
  showValue?: string;
  /**
   * @remarks
   * The value of the field that can be whitelisted for precise defense.
   * 
   * @example
   * 1791
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      fillType: 'FillType',
      maxLength: 'MaxLength',
      minLength: 'MinLength',
      name: 'Name',
      required: 'Required',
      showName: 'ShowName',
      showValue: 'ShowValue',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      fillType: 'string',
      maxLength: 'number',
      minLength: 'number',
      name: 'string',
      required: 'boolean',
      showName: 'string',
      showValue: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkField extends $dara.Model {
  /**
   * @remarks
   * The name of the field to be whitelisted in the configured whitelist rule.
   * 
   * @example
   * file path
   */
  filedAliasName?: string;
  /**
   * @remarks
   * The field to be whitelisted in the configured whitelist rule.
   * 
   * @example
   * gmtModified
   */
  filedName?: string;
  /**
   * @remarks
   * The wildcard in the configured whitelist rule. Valid values:
   * - **contains**: contains
   * - **notContains**: does not contain
   * - **regex**: regular expression
   * - **strEqual**: equals
   * - **strNotEqual**: does not equal
   * 
   * @example
   * contains
   */
  markMisType?: string;
  /**
   * @remarks
   * The rule value of the configured whitelist rule.
   * 
   * @example
   * 2022-04-25 10:11:04
   */
  markMisValue?: string;
  /**
   * @remarks
   * The specific operations supported for adding to the whitelist.
   */
  supportedMisType?: string[];
  /**
   * @remarks
   * The UUID of the server where the alert event occurred.
   * 
   * @example
   * 3d6b4a75-c28f-447b-9142-38f6252c****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      filedAliasName: 'FiledAliasName',
      filedName: 'FiledName',
      markMisType: 'MarkMisType',
      markMisValue: 'MarkMisValue',
      supportedMisType: 'SupportedMisType',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filedAliasName: 'string',
      filedName: 'string',
      markMisType: 'string',
      markMisValue: 'string',
      supportedMisType: { 'type': 'array', 'itemType': 'string' },
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedMisType)) {
      $dara.Model.validateArray(this.supportedMisType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkFieldsSource extends $dara.Model {
  /**
   * @remarks
   * The name of the field to be whitelisted in the whitelist rule.
   * 
   * @example
   * file path
   */
  filedAliasName?: string;
  /**
   * @remarks
   * The field to be whitelisted in the whitelist rule.
   * 
   * @example
   * gmtModified
   */
  filedName?: string;
  /**
   * @remarks
   * The rule value for configuring the whitelist rule.
   * 
   * @example
   * contains
   */
  markMisValue?: string;
  /**
   * @remarks
   * The specific operations supported for adding to the whitelist.
   */
  supportedMisType?: string[];
  static names(): { [key: string]: string } {
    return {
      filedAliasName: 'FiledAliasName',
      filedName: 'FiledName',
      markMisValue: 'MarkMisValue',
      supportedMisType: 'SupportedMisType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filedAliasName: 'string',
      filedName: 'string',
      markMisValue: 'string',
      supportedMisType: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportedMisType)) {
      $dara.Model.validateArray(this.supportedMisType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponse extends $dara.Model {
  /**
   * @remarks
   * The list of whitelist configurations for precise defense.
   */
  mappingMarkFields?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMappingMarkFields[];
  /**
   * @remarks
   * The list of configurations for the **advance_mark_mis_info** operation.
   */
  markField?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkField[];
  /**
   * @remarks
   * The list of available configuration types for the whitelist operation.
   */
  markFieldsSource?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkFieldsSource[];
  /**
   * @remarks
   * The operation for handling the alert. Valid values:
   * 
   * - **block_ip**: block
   * - **advance_mark_mis_info**: add to whitelist
   * - **ignore**: ignore
   * - **manual_handled**: manually handled
   * - **kill_process**: terminate process
   * - **cleanup**: deep scan and remove
   * - **kill_and_quara**: virus scan and removal
   * - **disable_malicious_defense**: disable malicious behavior defense
   * - **client_problem_check**: troubleshoot
   * - **quara**: quarantine
   * - **defense_mark_mis_info**: defend without notification
   * - **rm_defense_mark_mis_info**: enable message notification
   * - **rm_mark_mis_info**: remove from whitelist
   * - **cancle_manual**: cancel manual handling
   * 
   * @example
   * advance_mark_mis_info
   */
  operationCode?: string;
  /**
   * @remarks
   * The configuration of the sub-operation for handling the alert event.
   * 
   * > This parameter is required only when the value of **OperationCode** is **kill_and_quara** or **block_ip**. If **OperationCode** is set to other values, this parameter can be left empty.
   * 
   * @example
   * {"expireTime":1641566807783}
   */
  operationParams?: string;
  /**
   * @remarks
   * Specifies whether the current edition of Security Center allows you to handle this alert. Valid values:
   * 
   * - **true**: allowed
   * - **false**: not allowed
   * 
   * @example
   * false
   */
  userCanOperate?: boolean;
  static names(): { [key: string]: string } {
    return {
      mappingMarkFields: 'MappingMarkFields',
      markField: 'MarkField',
      markFieldsSource: 'MarkFieldsSource',
      operationCode: 'OperationCode',
      operationParams: 'OperationParams',
      userCanOperate: 'UserCanOperate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappingMarkFields: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMappingMarkFields },
      markField: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkField },
      markFieldsSource: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkFieldsSource },
      operationCode: 'string',
      operationParams: 'string',
      userCanOperate: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.mappingMarkFields)) {
      $dara.Model.validateArray(this.mappingMarkFields);
    }
    if(Array.isArray(this.markField)) {
      $dara.Model.validateArray(this.markField);
    }
    if(Array.isArray(this.markFieldsSource)) {
      $dara.Model.validateArray(this.markFieldsSource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID. Alibaba Cloud generates a unique identifier for each request to help troubleshoot and locate issues.
   * 
   * @example
   * B7A2000F-497E-5DA0-B14D-615CD410DD7E
   */
  requestId?: string;
  /**
   * @remarks
   * The list of details about the operations for handling the alert event.
   */
  securityEventOperationsResponse?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponse[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      securityEventOperationsResponse: 'SecurityEventOperationsResponse',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      securityEventOperationsResponse: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponse },
    };
  }

  validate() {
    if(Array.isArray(this.securityEventOperationsResponse)) {
      $dara.Model.validateArray(this.securityEventOperationsResponse);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

