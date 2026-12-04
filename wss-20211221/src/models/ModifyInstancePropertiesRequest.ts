// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstancePropertiesRequestProperties extends $dara.Model {
  /**
   * @remarks
   * The name of the instance property. For example, DisableRemainingNotify specifies whether to disable the remaining duration reminder for the client, and PackageUsedUpStrategy specifies the policy applied when the duration is exhausted.
   * 
   * @example
   * DisableRemainingNotify
   */
  key?: string;
  /**
   * @remarks
   * The value of the instance property. When Key is set to DisableRemainingNotify, only the string true or false is supported, and ResourceType must be set to DurationPackage. A value of true specifies that the remaining duration reminder for the client is disabled. A value of false specifies that the reminder is retained and triggered based on the original conditions. Administrator notifications continue to be triggered based on the original conditions. For other properties, pass values based on their respective definitions.
   * 
   * @example
   * true
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class ModifyInstancePropertiesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the instance.
   * 
   * @example
   * mdp-0c62ayep0nk4v****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance IDs.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The key of the attribute.
   * 
   * @example
   * PackageUsedUpStrategy
   */
  key?: string;
  /**
   * @remarks
   * The list of instance properties to be modified. You can modify multiple key-value pairs at a time. The specified key-value pairs are merged with the original Key and Value parameters. If the values of properties with the same name are identical, the duplicates are removed. If the values are different, a parameter error is returned.
   */
  properties?: ModifyInstancePropertiesRequestProperties[];
  /**
   * @remarks
   * The resource type.
   * > This parameter is case-sensitive. Make sure that the spelling is correct.
   * 
   * This parameter is required.
   * 
   * @example
   * DurationPackage
   */
  resourceType?: string;
  /**
   * @remarks
   * The value of the attribute.
   * 
   * - PackageUsedUpStrategy: [enum]
   *    - Postpaid (switches to the pay-as-you-go billing method)
   *    - Shutdown (hibernation or shutdown)
   *    - Maintenance (stops the instance and enters the O&M mode, and client connections are not allowed)
   * 
   * @example
   * Postpaid
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      instanceIds: 'InstanceIds',
      key: 'Key',
      properties: 'Properties',
      resourceType: 'ResourceType',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      key: 'string',
      properties: { 'type': 'array', 'itemType': ModifyInstancePropertiesRequestProperties },
      resourceType: 'string',
      value: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.properties)) {
      $dara.Model.validateArray(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

