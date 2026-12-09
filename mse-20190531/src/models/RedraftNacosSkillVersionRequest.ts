// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RedraftNacosSkillVersionRequest extends $dara.Model {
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
   * The namespace ID of the destination Nacos instance. Specify public for the default namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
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
   * The version number to re-edit.
   * 
   * This parameter is required.
   * 
   * @example
   * 0.0.2
   */
  skillVersion?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      skillName: 'SkillName',
      skillVersion: 'SkillVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      namespaceId: 'string',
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

