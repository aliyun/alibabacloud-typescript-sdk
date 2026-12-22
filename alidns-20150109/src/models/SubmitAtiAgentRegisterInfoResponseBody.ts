// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAtiAgentRegisterInfoResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The unauthorized operation that was attempted.
   * 
   * @example
   * AddRspDomainServerHoldStatusForGateway
   */
  authAction?: string;
  /**
   * @remarks
   * The display name of the authorized principal.
   * 
   * @example
   * 2015555733387XXXX
   */
  authPrincipalDisplayName?: string;
  /**
   * @remarks
   * The ID of the authorized principal owner.
   * 
   * @example
   * 10469733312XXX
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The identity type.
   * 
   * @example
   * SubUser
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The encoded full diagnostic message.
   * 
   * @example
   * AQEAAAAAaNIARXXXXUQwNjE0LUQzN0XXXXVEQy1BQzExLTMzXXXXNTkxRjk1Ng==
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The cause of the authentication failure. Valid values:
   * - ExplicitDeny: Explicitly denied.
   * - ImplicitDeny: Implicitly denied.
   * 
   * @example
   * ImplicitDeny
   */
  noPermissionType?: string;
  /**
   * @remarks
   * The policy type.
   * 
   * @example
   * DlpSend
   */
  policyType?: string;
  static names(): { [key: string]: string } {
    return {
      authAction: 'AuthAction',
      authPrincipalDisplayName: 'AuthPrincipalDisplayName',
      authPrincipalOwnerId: 'AuthPrincipalOwnerId',
      authPrincipalType: 'AuthPrincipalType',
      encodedDiagnosticMessage: 'EncodedDiagnosticMessage',
      noPermissionType: 'NoPermissionType',
      policyType: 'PolicyType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authAction: 'string',
      authPrincipalDisplayName: 'string',
      authPrincipalOwnerId: 'string',
      authPrincipalType: 'string',
      encodedDiagnosticMessage: 'string',
      noPermissionType: 'string',
      policyType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitAtiAgentRegisterInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about the access denial. This field is returned only when RAM authentication fails.
   */
  accessDeniedDetail?: SubmitAtiAgentRegisterInfoResponseBodyAccessDeniedDetail;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 6856BCF6-11D6-4D7E-AC53-FD579933522B
   */
  requestId?: string;
  /**
   * @remarks
   * The agent status. Valid values:
   * - Draft: The agent registration form is being filled out and has not been officially submitted. In the draft status, only modification and detail viewing operations are supported.
   * - Private CA Pending Issuance: The agent registration has been officially submitted. Alibaba Cloud has completed the ACME DNS-01 pre-check and submitted the registration information and generated DNS records to CNNIC. The system is waiting for CNNIC to approve the application, issue the private CA, and complete the TL sealing.
   * - DNS Pending Verification: CNNIC has approved the application, issued the private CA certificate, and completed the TL sealing, but the user\"s DNS records have not been verified. The system is waiting for the user to add the corresponding DNS records in the domain name resolution and complete the verification.
   * - Active: All processes are completed. The private CA certificate has been issued, the TL has been sealed, and the DNS records have been verified. The agent is activated and can be discovered and trusted by the entire network.
   * - Expired: The agent identity certificate has expired, and the user has not updated the certificate within the validity period.
   * - Revoked: The agent certificate has been revoked, the DNS records have been cleared, and the agent cannot be discovered or trusted. This status cannot be reverted to Active.
   * 
   * @example
   * Private CA Pending Issuance
   */
  status?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: SubmitAtiAgentRegisterInfoResponseBodyAccessDeniedDetail,
      requestId: 'string',
      status: 'boolean',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

