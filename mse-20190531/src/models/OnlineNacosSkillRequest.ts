// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnlineNacosSkillRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Nacos instance.
   * 
   * This parameter is required.
   * 
   * @example
   * mse-cn-0d9example
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the namespace in the target Nacos instance. To use the default namespace, explicitly pass public.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * The scope of the operation. Valid values: skill (the entire skill) and version (a specified version).
   * 
   * @example
   * version
   */
  scope?: string;
  /**
   * @remarks
   * The name of the skill.
   * 
   * This parameter is required.
   * 
   * @example
   * customer-service-skill
   */
  skillName?: string;
  /**
   * @remarks
   * The version number. This parameter is required when the scope is set to version.
   * 
   * @example
   * 0.0.2
   */
  skillVersion?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      scope: 'Scope',
      skillName: 'SkillName',
      skillVersion: 'SkillVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      namespaceId: 'string',
      scope: 'string',
      skillName: 'string',
      skillVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

