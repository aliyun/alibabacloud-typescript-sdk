// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishObjectListRequestPublishCommand extends $dara.Model {
  /**
   * @remarks
   * The publish remark.
   * 
   * @example
   * Publish
   */
  applyReason?: string;
  /**
   * @remarks
   * The publish comment. The maximum string length is 1,024 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Publish
   */
  comment?: string;
  /**
   * @remarks
   * Specifies whether to enable publish approval. Default value: false.
   * 
   * @example
   * true
   */
  openPublishApprove?: boolean;
  /**
   * @remarks
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567
   */
  projectId?: number;
  /**
   * @remarks
   * The list of IDs for the pending submit records to be published. A maximum of 50 submit IDs are supported.
   * 
   * This parameter is required.
   */
  submitIdList?: number[];
  static names(): { [key: string]: string } {
    return {
      applyReason: 'ApplyReason',
      comment: 'Comment',
      openPublishApprove: 'OpenPublishApprove',
      projectId: 'ProjectId',
      submitIdList: 'SubmitIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyReason: 'string',
      comment: 'string',
      openPublishApprove: 'boolean',
      projectId: 'number',
      submitIdList: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.submitIdList)) {
      $dara.Model.validateArray(this.submitIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PublishObjectListRequest extends $dara.Model {
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The publish command.
   * 
   * This parameter is required.
   */
  publishCommand?: PublishObjectListRequestPublishCommand;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      publishCommand: 'PublishCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      publishCommand: PublishObjectListRequestPublishCommand,
    };
  }

  validate() {
    if(this.publishCommand && typeof (this.publishCommand as any).validate === 'function') {
      (this.publishCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

