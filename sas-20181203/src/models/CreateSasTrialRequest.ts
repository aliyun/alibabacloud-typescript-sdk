// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSasTrialRequestRequestForm extends $dara.Model {
  /**
   * @remarks
   * The reason for applying for the trial.
   * 
   * @example
   * for poc
   */
  tryReason?: string;
  static names(): { [key: string]: string } {
    return {
      tryReason: 'TryReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tryReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSasTrialRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use different tokens for different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. A value of true indicates that only the request is checked and no actual operation is performed. A value of false indicates that the request is normally executed. Default value: false. When DryRun is set to true, the trial eligibility of the account is still verified. If the trial conditions are not met, the error code -501 may still be returned.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether the request is initiated from the ECS console. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  fromEcs?: boolean;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The reason for applying for the trial. You must provide a reason for a second trial.
   */
  requestForm?: CreateSasTrialRequestRequestForm;
  /**
   * @remarks
   * The member accounts ID (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The trial type. Valid values:
   * - **0**: Trial not allowed.
   * - **1**: First trial.
   * - **2**: Second trial.
   * 
   * > Call the [GetCanTrySas](https://help.aliyun.com/document_detail/2623574.html) operation to obtain this parameter. You can enable the trial only when this value is not 0.
   * 
   * @example
   * 1
   */
  tryType?: number;
  /**
   * @remarks
   * The trial edition. Valid values:
   * - **3**: Enterprise Edition.
   * - **7**: Ultimate Edition.
   * 
   * > Call the [GetCanTrySas](https://help.aliyun.com/document_detail/2623574.html) operation to obtain this parameter.
   * 
   * @example
   * 7
   */
  tryVersion?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      fromEcs: 'FromEcs',
      lang: 'Lang',
      requestForm: 'RequestForm',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tryType: 'TryType',
      tryVersion: 'TryVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      fromEcs: 'boolean',
      lang: 'string',
      requestForm: CreateSasTrialRequestRequestForm,
      resourceDirectoryAccountId: 'number',
      tryType: 'number',
      tryVersion: 'number',
    };
  }

  validate() {
    if(this.requestForm && typeof (this.requestForm as any).validate === 'function') {
      (this.requestForm as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

