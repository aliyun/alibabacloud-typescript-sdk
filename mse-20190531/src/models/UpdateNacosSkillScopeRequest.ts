// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNacosSkillScopeRequest extends $dara.Model {
  /**
   * @remarks
   * The Nacos instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * mse-cn-0d9example
   */
  instanceId?: string;
  /**
   * @remarks
   * The namespace ID of the destination Nacos instance. Explicitly pass public for the default namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * The visibility.
   * 
   * This parameter is required.
   * 
   * @example
   * PUBLIC
   */
  scope?: string;
  /**
   * @remarks
   * The skill name.
   * 
   * This parameter is required.
   * 
   * @example
   * customer-service-skill
   */
  skillName?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      scope: 'Scope',
      skillName: 'SkillName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      namespaceId: 'string',
      scope: 'string',
      skillName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

