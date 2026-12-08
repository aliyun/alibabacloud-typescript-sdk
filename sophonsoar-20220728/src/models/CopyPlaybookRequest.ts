// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CopyPlaybookRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the playbook.
   * 
   * @example
   * playbook description
   */
  description?: string;
  /**
   * @remarks
   * The display name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * playbook_xxx
   */
  displayName?: string;
  /**
   * @remarks
   * The language type for the request and response messages. Valid values:
   * 
   * - **zh** (default): Chinese.
   * 
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The release version of the playbook to copy. Default value: 0. Valid values:
   * - -1: the version currently being edited.
   * 
   * - 0: the latest published version of the playbook.
   * When SourcePlaybookUuid points to a preset-type playbook (which you can verify by checking the OwnType field returned by DescribePlaybooks), use ReleaseVersion=0. Preset playbooks do not have editable draft versions. Setting ReleaseVersion=-1 causes the request to fail.
   * 
   * @example
   * 0
   */
  releaseVersion?: string;
  /**
   * @remarks
   * The user ID of the member to which the administrator switches the view.
   * 
   * @example
   * 137602*****718726
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * 
   * - **0** (default): the current account view.
   * 
   * - **1**: the global account view.
   * 
   * @example
   * 0
   */
  roleType?: string;
  /**
   * @remarks
   * The UUID of the playbook to copy.
   * >You can call the [DescribePlaybooks](https://help.aliyun.com/document_detail/3000306.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 94bc318c-****-4cba-****-801ccb0d739f
   */
  sourcePlaybookUuid?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      displayName: 'DisplayName',
      lang: 'Lang',
      releaseVersion: 'ReleaseVersion',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      sourcePlaybookUuid: 'SourcePlaybookUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      displayName: 'string',
      lang: 'string',
      releaseVersion: 'string',
      roleFor: 'number',
      roleType: 'string',
      sourcePlaybookUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

