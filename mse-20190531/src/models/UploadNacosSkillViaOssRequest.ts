// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadNacosSkillViaOssRequest extends $dara.Model {
  /**
   * @remarks
   * The commit message for the current skill upload.
   * 
   * @example
   * Upload customer service skill version 1.0.0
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
   * The ID of the namespace in the destination Nacos instance. To use the default namespace, explicitly pass public.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * The name of the OSS object that stores the skill ZIP file to be uploaded.
   * 
   * This parameter is required.
   * 
   * @example
   * skills/customer-service-skill.zip
   */
  ossObjectName?: string;
  /**
   * @remarks
   * Specifies whether to overwrite an existing skill. Default value: false.
   * 
   * @example
   * false
   */
  overwrite?: boolean;
  /**
   * @remarks
   * Specifies the target version to upload. This parameter is optional and serves as a fallback when no version information is included in the ZIP file.
   * 
   * @example
   * 1.0.0
   */
  targetVersion?: string;
  static names(): { [key: string]: string } {
    return {
      commitMsg: 'CommitMsg',
      instanceId: 'InstanceId',
      namespaceId: 'NamespaceId',
      ossObjectName: 'OssObjectName',
      overwrite: 'Overwrite',
      targetVersion: 'TargetVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitMsg: 'string',
      instanceId: 'string',
      namespaceId: 'string',
      ossObjectName: 'string',
      overwrite: 'boolean',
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

