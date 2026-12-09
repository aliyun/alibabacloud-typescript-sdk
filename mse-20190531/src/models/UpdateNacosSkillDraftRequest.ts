// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNacosSkillDraftRequest extends $dara.Model {
  /**
   * @remarks
   * The commit message.
   * 
   * @example
   * Update description
   */
  commitMsg?: string;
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
   * The namespace ID of the target Nacos instance. Explicitly pass public for the default namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * The JSON string of the skill card, which contains the complete skill information.
   * 
   * This parameter is required.
   * 
   * @example
   * {"name":"customer-service-skill","description":"..."}
   */
  skillCard?: string;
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
      commitMsg: 'CommitMsg',
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      skillCard: 'SkillCard',
      skillName: 'SkillName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitMsg: 'string',
      instanceId: 'string',
      namespaceId: 'string',
      skillCard: 'string',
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

