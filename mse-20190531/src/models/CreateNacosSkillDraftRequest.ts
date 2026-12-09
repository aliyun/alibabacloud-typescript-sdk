// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateNacosSkillDraftRequest extends $dara.Model {
  /**
   * @remarks
   * The version based on which the skill is forked. If you do not specify this parameter, a new skill is created.
   * 
   * @example
   * 0.0.1
   */
  basedOnVersion?: string;
  /**
   * @remarks
   * The commit message.
   * 
   * @example
   * Initial version
   */
  commitMsg?: string;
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
   * The ID of the namespace in the specified Nacos instance. To use the default namespace, explicitly specify public.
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
   * @example
   * {"name":"customer-service-skill","description":"..."}
   */
  skillCard?: string;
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
   * The specified draft version number. If you do not specify this parameter, the version number is automatically incremented.
   * 
   * @example
   * 0.0.2
   */
  targetVersion?: string;
  static names(): { [key: string]: string } {
    return {
      basedOnVersion: 'BasedOnVersion',
      commitMsg: 'CommitMsg',
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      skillCard: 'SkillCard',
      skillName: 'SkillName',
      targetVersion: 'TargetVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      basedOnVersion: 'string',
      commitMsg: 'string',
      instanceId: 'string',
      namespaceId: 'string',
      skillCard: 'string',
      skillName: 'string',
      targetVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

