// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNacosSkillLabelsRequest extends $dara.Model {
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
   * The JSON string for the version label mapping.
   * 
   * This parameter is required.
   * 
   * @example
   * {"latest":"0.0.2","stable":"0.0.1"}
   */
  labels?: string;
  /**
   * @remarks
   * The namespace ID of the destination Nacos instance. To use the default namespace, explicitly pass public.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * The name of the Skill.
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
      labels: 'Labels',
      namespaceId: 'NamespaceId',
      skillName: 'SkillName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      labels: 'string',
      namespaceId: 'string',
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

