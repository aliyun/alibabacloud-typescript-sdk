// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSmsSignResponseBodyAuditInfo extends $dara.Model {
  /**
   * @remarks
   * The review time. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2024-06-03 12:02:34
   */
  auditDate?: string;
  /**
   * @remarks
   * The reason for rejection.
   * 
   * @example
   * The qualification information is insufficient to determine whether this signature can be applied for
   */
  rejectInfo?: string;
  static names(): { [key: string]: string } {
    return {
      auditDate: 'AuditDate',
      rejectInfo: 'RejectInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditDate: 'string',
      rejectInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsSignResponseBodySignIspRegisterDetailListRegisterStatusReasons extends $dara.Model {
  /**
   * @remarks
   * The reason code for the registration status. Valid values:
   * - **UNBINDING_QUA**: The signature is not associated with a qualification.
   * - **BINDING_INCOMPLETE_QUA**: The associated qualification information is incomplete.
   * - **NON_REGISTER**: No registration is initiated.
   * - **REGISTERING**: The signature is being registered.
   * - **DETECTING**: No detection is initiated or detection is in progress.
   * - **DETECT_SUCCESS**: Registration successful.
   * - **QUALIFICATION_ERROR**: Qualification error.
   * - **SIGNATURE_ERROR**: Signature error.
   * - **SIGNATURE_QUALIFICATION_ERROR**: The signature does not match the qualification.
   * - **ONE_CODE_MULTIPLE_SIGN**: Extension code error.
   * - **OTHERS_ERROR**: Other errors.
   * - **REGISTER_TIMEOUT**: Registration timed out.
   * - **NO_SEND_RECORD**: The signature has no sending records for more than 6 months.
   * - **EXT_CODE_RECYCLE**: The extension code is reclaimed.
   * - **SUBPORT_RECYCLE**: The sub-port is regulated by the carrier.
   * 
   * @example
   * REGISTER_TIMEOUT
   */
  reasonCode?: string;
  /**
   * @remarks
   * The list of reason descriptions. Zero or more reason descriptions may be returned. A reason code does not necessarily have a corresponding reason description.
   */
  reasonDescList?: string[];
  static names(): { [key: string]: string } {
    return {
      reasonCode: 'ReasonCode',
      reasonDescList: 'ReasonDescList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reasonCode: 'string',
      reasonDescList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.reasonDescList)) {
      $dara.Model.validateArray(this.reasonDescList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsSignResponseBodySignIspRegisterDetailList extends $dara.Model {
  /**
   * @remarks
   * The carrier type. Valid values:
   * - **mobile**: China Mobile.
   * - **unicom**: China Unicom.
   * - **telecom**: China Telecom.
   * 
   * @example
   * telecom
   */
  operatorCode?: string;
  /**
   * @remarks
   * The time when the carrier provided feedback. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2025-06-13 15:55:26
   */
  operatorCompleteTime?: string;
  /**
   * @remarks
   * The registration status. Valid values:
   * 
   * - **0**: Registration failed. The reason may be that the qualification information is inconsistent with the MIIT registration information, or the carrier does not support the registration. Log on to the [Short Message Service console](https://dysms.console.aliyun.com/domestic/text/sign) to view the specific reason and perform operations as prompted.
   * - **1**: Registered and pending verification. At least one sub-port carrier has returned a successful registration result. Send verification codes or notification messages to mobile phone numbers of different carriers in small batches and multiple times for verification.
   * - **2**: Registration expired. The registration result expires if the signature has no sending records for more than 6 months. To reuse the signature, initiate a new registration in the [Short Message Service console](https://dysms.console.aliyun.com/domestic/text/sign).
   * - **3**: Registration successful. At least one sub-port carrier has returned a successful registration result, and the verified message delivery success rate meets expectations. Continue to monitor the delivery success rate.
   * - **-1**: Registering. No registration result has been received from the carrier. Wait until the signature registration status changes to Registered and pending verification before sending messages in batches. You can try sending messages by using this signature in small batches and multiple times to observe the delivery effect.
   * - **-2**: Not registered. The reason may be that the signature is not associated with a real-name qualification or the associated qualification information is incomplete. Modify the current qualification or edit the signature to bind another qualification, and then initiate a new registration.
   * 
   * For more information about the real-name registration of signatures and recommended operations, see [Real-name registration of signatures and recommended operations](https://help.aliyun.com/document_detail/2873145.html).
   * 
   * @example
   * 0
   */
  registerStatus?: number;
  /**
   * @remarks
   * The list of reasons for the registration status.
   */
  registerStatusReasons?: GetSmsSignResponseBodySignIspRegisterDetailListRegisterStatusReasons[];
  static names(): { [key: string]: string } {
    return {
      operatorCode: 'OperatorCode',
      operatorCompleteTime: 'OperatorCompleteTime',
      registerStatus: 'RegisterStatus',
      registerStatusReasons: 'RegisterStatusReasons',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operatorCode: 'string',
      operatorCompleteTime: 'string',
      registerStatus: 'number',
      registerStatusReasons: { 'type': 'array', 'itemType': GetSmsSignResponseBodySignIspRegisterDetailListRegisterStatusReasons },
    };
  }

  validate() {
    if(Array.isArray(this.registerStatusReasons)) {
      $dara.Model.validateArray(this.registerStatusReasons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsSignResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the app ICP filing entity.
   * 
   * @example
   * 1000009***123
   */
  appIcpRecordId?: number;
  /**
   * @remarks
   * The common scenarios content.
   * 
   * @example
   * http://www.aliyun.com/
   */
  applyScene?: string;
  /**
   * @remarks
   * The review information.
   */
  auditInfo?: GetSmsSignResponseBodyAuditInfo;
  /**
   * @remarks
   * The review status of the letter of authorization. Valid values:
   * - true: Approved.
   * - false: Rejected. This includes all statuses other than approved.
   * 
   * @example
   * true
   */
  authorizationLetterAuditPass?: boolean;
  /**
   * @remarks
   * The ID of the letter of authorization.
   * 
   * @example
   * 1000********1234
   */
  authorizationLetterId?: number;
  /**
   * @remarks
   * The status code of the request. Valid values:
   * 
   * - OK: The request is successful.
   * - Other error codes: For more information, see [API error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The date and time when the text message signature was created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2024-06-03 10:02:34
   */
  createDate?: string;
  /**
   * @remarks
   * The list of supplementary files, such as uploaded business proof files or business screenshot files.
   */
  fileUrlList?: string[];
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The ticket ID.
   * 
   * Reviewers use this parameter when querying the review. You must provide this ticket ID when you request an expedited review.
   * 
   * @example
   * 20044156924
   */
  orderId?: string;
  /**
   * @remarks
   * The qualification ID. This is the ID of the qualification associated with the signature application.
   * 
   * @example
   * 2004393****
   */
  qualificationId?: number;
  /**
   * @remarks
   * **[Deprecated]** Use `SignIspRegisterDetailList` to view the real-name registration results of each carrier.
   * 
   * The real-name registration result of the signature. Valid values:
   * - 0: Registration failed.
   * - 1: Registration successful.
   * - 2: Registration expired.
   * - -1: No status.
   * 
   * For more information about the real-name registration of signatures and recommended operations, see [Real-name registration of signatures and recommended operations](https://help.aliyun.com/document_detail/2873145.html).
   * 
   * @example
   * 1
   */
  registerResult?: number;
  /**
   * @remarks
   * The scenario description of the text message signature. The description cannot exceed 200 characters in length.
   * 
   * @example
   * Verification code for logon scenarios
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8DE990
   */
  requestId?: string;
  /**
   * @remarks
   * The code of the text message signature.
   * 
   * @example
   * SIGN_100000077042023_17174665*****_ZM2kG
   */
  signCode?: string;
  /**
   * @remarks
   * The list of carrier registration statuses. To obtain the data returned for this parameter, you must [update the SDK](https://api.aliyun.com/api-tools/sdk/Dysmsapi?version=2017-05-25&language=java-tea&tab=primer-doc) to version 4.1.2 or later.
   */
  signIspRegisterDetailList?: GetSmsSignResponseBodySignIspRegisterDetailList[];
  /**
   * @remarks
   * The name of the text message signature.
   * 
   * @example
   * Logon verification
   */
  signName?: string;
  /**
   * @remarks
   * The review status of the signature. Valid values:
   * 
   * - **0**: Under review.
   * - **1**: Approved.
   * - **2**: Rejected. Check the `AuditInfo.RejectInfo` response parameter for the reason.
   * - **10**: Review canceled.
   * 
   * @example
   * 2
   */
  signStatus?: number;
  /**
   * @remarks
   * The signature tag. Valid values:
   * 
   * - 2: Custom signature created by the user.
   * - 3: Signature provided by the system.
   * - 4: Test signature.
   * - 5: Trial signature.
   * 
   * @example
   * 2
   */
  signTag?: string;
  /**
   * @remarks
   * The scenarios of the signature.
   * 
   * @example
   * Registered trademark name
   */
  signUsage?: string;
  /**
   * @remarks
   * Specifies whether the signature is used by the applicant or a third party.
   * 
   * - false: Used by the applicant. This is the default value.
   * 
   * - true: Used by a third party.
   * 
   * @example
   * false
   */
  thirdParty?: boolean;
  /**
   * @remarks
   * The ID of the trademark entity.
   * 
   * @example
   * 1000009081***
   */
  trademarkId?: number;
  static names(): { [key: string]: string } {
    return {
      appIcpRecordId: 'AppIcpRecordId',
      applyScene: 'ApplyScene',
      auditInfo: 'AuditInfo',
      authorizationLetterAuditPass: 'AuthorizationLetterAuditPass',
      authorizationLetterId: 'AuthorizationLetterId',
      code: 'Code',
      createDate: 'CreateDate',
      fileUrlList: 'FileUrlList',
      message: 'Message',
      orderId: 'OrderId',
      qualificationId: 'QualificationId',
      registerResult: 'RegisterResult',
      remark: 'Remark',
      requestId: 'RequestId',
      signCode: 'SignCode',
      signIspRegisterDetailList: 'SignIspRegisterDetailList',
      signName: 'SignName',
      signStatus: 'SignStatus',
      signTag: 'SignTag',
      signUsage: 'SignUsage',
      thirdParty: 'ThirdParty',
      trademarkId: 'TrademarkId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appIcpRecordId: 'number',
      applyScene: 'string',
      auditInfo: GetSmsSignResponseBodyAuditInfo,
      authorizationLetterAuditPass: 'boolean',
      authorizationLetterId: 'number',
      code: 'string',
      createDate: 'string',
      fileUrlList: { 'type': 'array', 'itemType': 'string' },
      message: 'string',
      orderId: 'string',
      qualificationId: 'number',
      registerResult: 'number',
      remark: 'string',
      requestId: 'string',
      signCode: 'string',
      signIspRegisterDetailList: { 'type': 'array', 'itemType': GetSmsSignResponseBodySignIspRegisterDetailList },
      signName: 'string',
      signStatus: 'number',
      signTag: 'string',
      signUsage: 'string',
      thirdParty: 'boolean',
      trademarkId: 'number',
    };
  }

  validate() {
    if(this.auditInfo && typeof (this.auditInfo as any).validate === 'function') {
      (this.auditInfo as any).validate();
    }
    if(Array.isArray(this.fileUrlList)) {
      $dara.Model.validateArray(this.fileUrlList);
    }
    if(Array.isArray(this.signIspRegisterDetailList)) {
      $dara.Model.validateArray(this.signIspRegisterDetailList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

