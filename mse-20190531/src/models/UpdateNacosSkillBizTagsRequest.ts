// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNacosSkillBizTagsRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON array string of business tags.
   * 
   * This parameter is required.
   * 
   * @example
   * ["cs","qa","support"]
   */
  bizTags?: string;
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
   * The name of the skill.
   * 
   * This parameter is required.
   * 
   * @example
   * customer-service-skill
   */
  skillName?: string;
  static names(): { [key: string]: string } {
    return {
      bizTags: 'BizTags',
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      skillName: 'SkillName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizTags: 'string',
      instanceId: 'string',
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

