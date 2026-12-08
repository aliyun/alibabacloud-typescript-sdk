// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RevertPlaybookReleaseRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to publish the version directly after the rollback.
   * - **true** (default): Publish and roll back.
   * - **false**: Only roll back without publishing.
   * 
   * @example
   * true
   */
  isPublish?: boolean;
  /**
   * @remarks
   * The ID of the playbook release version.
   * >You can call the [DescribePlaybookReleases](~~DescribePlaybookReleases~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 32372
   */
  playReleaseId?: number;
  /**
   * @remarks
   * The UUID of the playbook.
   * >You can call the [DescribePlaybooks](~~DescribePlaybooks~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 185295a1-c987-4b64-8796-xxxxxxxx
   */
  playbookUuid?: string;
  static names(): { [key: string]: string } {
    return {
      isPublish: 'IsPublish',
      playReleaseId: 'PlayReleaseId',
      playbookUuid: 'PlaybookUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isPublish: 'boolean',
      playReleaseId: 'number',
      playbookUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

