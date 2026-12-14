// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTransferInByInstanceIdResponseBody extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The email address to which the domain name transfer-in confirmation email is sent.
   * 
   * @example
   * username@example.com
   */
  email?: string;
  /**
   * @remarks
   * The time when the domain name transfer-in expires. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss, and the default time zone of the service runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2018-03-28 00:41:42
   */
  expirationDate?: string;
  /**
   * @remarks
   * The timestamp when the transfer-in expires.
   * 
   * @example
   * 1514428524669
   */
  expirationDateLong?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * S20181T0WLI85212
   */
  instanceId?: string;
  /**
   * @remarks
   * The time when the transfer-in information was updated. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss, and the default time zone of the service runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2018-03-28 00:41:42
   */
  modificationDate?: string;
  /**
   * @remarks
   * The timestamp when the transfer-in information was updated.
   * 
   * @example
   * 1514428524669
   */
  modificationDateLong?: number;
  /**
   * @remarks
   * Specifies whether email verification is required.
   * 
   * @example
   * true
   */
  needMailCheck?: boolean;
  /**
   * @remarks
   * The type of the progress bar for the transfer process. Valid values:
   * - **0**: Both email verification and naming review are required.
   * - **1**: Email verification is required, but naming review is not required.
   * - **2**: Naming review is required, but email verification is not required.
   * - **3**: Neither email verification nor naming review is required.
   * 
   * @example
   * 0
   */
  progressBarType?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * AF7D4DCE-0776-47F2-A9B2-6FB85A87AA60
   */
  requestId?: string;
  /**
   * @remarks
   * The error code for the failure cause when the transfer fails. Valid values:
   * - **clientCancelled**: You canceled the domain name transfer-in.
   * - **clientRejected**: The original domain name registrar rejected the domain name transfer-in, or you rejected the transfer-in through the original registrar.
   * - **serverCancelled**: The registry canceled the transfer-in.
   * - **transferProhibited**: The domain name is in the transfer-prohibited status.
   * - **transferExpired**: You did not complete the transfer-in confirmation within the validity period.
   * - **nameVerificationFailed**: The domain name failed the naming review.
   * - **transferSubmitted**: Another user has already submitted a transfer-in request for the domain name.
   * 
   * @example
   * clientCancelled
   */
  resultCode?: string;
  /**
   * @remarks
   * The time when the transfer succeeded or failed. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss, and the default time zone of the service runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2018-03-28 00:41:42
   */
  resultDate?: string;
  /**
   * @remarks
   * The timestamp when the transfer succeeded or failed.
   * 
   * @example
   * 1514428524669
   */
  resultDateLong?: number;
  /**
   * @remarks
   * The description of the failure cause when the transfer fails.
   * 
   * @example
   * You canceled this domain name transfer-in
   */
  resultMsg?: string;
  /**
   * @remarks
   * The transfer status. Valid values:
   * - **INIT**: The transfer-in is submitted.
   * - **AUTHORIZATION**: The transfer-in is authorized (email verification).
   * - **NAME_VERIFICATION**: The naming review is in progress.
   * - **PASSWORD_VERIFICATION**: The transfer authorization code is being verified.
   * - **PENDING**: The transfer-in is being processed.
   * - **SUCCESS**: The transfer-in succeeds.
   * - **FAIL**: The transfer-in fails.
   * 
   * @example
   * SUCCESS
   */
  simpleTransferInStatus?: string;
  /**
   * @remarks
   * The detailed status of the domain name transfer-in. Valid values:
   * - **10**: Initial status.
   * - **11**: The email verification token link is sent.
   * - **19**: The token link is verified.
   * - **20**: The naming review is submitted.
   * - **21**: The naming review fails.
   * - **29**: The naming review succeeds.
   * - **31**: The transfer authorization code is incorrect.
   * - **39**: The transfer-in is successfully submitted.
   * - **50**: The customer cancels the transfer-in.
   * - **51**: The transfer-in fails.
   * - **52**: The transfer-in expires.
   * - **59**: The transfer-in succeeds.
   * 
   * @example
   * 11
   */
  status?: number;
  /**
   * @remarks
   * The time when the transfer request was submitted. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss, and the default time zone of the service runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2018-03-28 00:41:42
   */
  submissionDate?: string;
  /**
   * @remarks
   * The timestamp when the transfer request was submitted.
   * 
   * @example
   * 1514428524669
   */
  submissionDateLong?: number;
  /**
   * @remarks
   * The time when the transfer authorization code was successfully submitted. The time format varies based on the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss, and the default time zone of the service runtime is used. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd,yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2018-03-28 00:41:42
   */
  transferAuthorizationCodeSubmissionDate?: string;
  /**
   * @remarks
   * The timestamp when the transfer authorization code was successfully submitted.
   * 
   * @example
   * 1514428524669
   */
  transferAuthorizationCodeSubmissionDateLong?: number;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 123456
   */
  userId?: string;
  /**
   * @remarks
   * Specifies whether the email address of the domain name registrant is obtained through WHOIS lookup. If the domain name transfer-in is in the authorization (email verification) stage and this field is set to **false**, the email address of the domain name registrant is not obtained through WHOIS lookup, and manual processing is required.
   * 
   * @example
   * true
   */
  whoisMailStatus?: boolean;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      email: 'Email',
      expirationDate: 'ExpirationDate',
      expirationDateLong: 'ExpirationDateLong',
      instanceId: 'InstanceId',
      modificationDate: 'ModificationDate',
      modificationDateLong: 'ModificationDateLong',
      needMailCheck: 'NeedMailCheck',
      progressBarType: 'ProgressBarType',
      requestId: 'RequestId',
      resultCode: 'ResultCode',
      resultDate: 'ResultDate',
      resultDateLong: 'ResultDateLong',
      resultMsg: 'ResultMsg',
      simpleTransferInStatus: 'SimpleTransferInStatus',
      status: 'Status',
      submissionDate: 'SubmissionDate',
      submissionDateLong: 'SubmissionDateLong',
      transferAuthorizationCodeSubmissionDate: 'TransferAuthorizationCodeSubmissionDate',
      transferAuthorizationCodeSubmissionDateLong: 'TransferAuthorizationCodeSubmissionDateLong',
      userId: 'UserId',
      whoisMailStatus: 'WhoisMailStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      email: 'string',
      expirationDate: 'string',
      expirationDateLong: 'number',
      instanceId: 'string',
      modificationDate: 'string',
      modificationDateLong: 'number',
      needMailCheck: 'boolean',
      progressBarType: 'number',
      requestId: 'string',
      resultCode: 'string',
      resultDate: 'string',
      resultDateLong: 'number',
      resultMsg: 'string',
      simpleTransferInStatus: 'string',
      status: 'number',
      submissionDate: 'string',
      submissionDateLong: 'number',
      transferAuthorizationCodeSubmissionDate: 'string',
      transferAuthorizationCodeSubmissionDateLong: 'number',
      userId: 'string',
      whoisMailStatus: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

