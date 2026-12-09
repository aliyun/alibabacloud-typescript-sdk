// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishNacosSkillVersionRequest extends $dara.Model {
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
   * The skill name.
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

