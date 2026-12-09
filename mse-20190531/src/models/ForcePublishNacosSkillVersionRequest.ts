// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ForcePublishNacosSkillVersionRequest extends $dara.Model {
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
   * The ID of the namespace in the target Nacos instance. To use the default namespace, explicitly set this parameter to public.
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
   * The version number.
   * 
   * This parameter is required.
   * 
   * @example
   * 0.0.2
   */
  skillVersion?: string;
  /**
   * @remarks
   * Specifies whether to update the latest label.
   * 
   * @example
   * true
   */
  updateLatestLabel?: boolean;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      skillName: 'SkillName',
      skillVersion: 'SkillVersion',
      updateLatestLabel: 'UpdateLatestLabel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      namespaceId: 'string',
      skillName: 'string',
      skillVersion: 'string',
      updateLatestLabel: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

