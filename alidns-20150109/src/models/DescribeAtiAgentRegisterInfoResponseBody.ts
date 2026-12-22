// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAtiAgentRegisterInfoResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The unauthorized operation that was attempted.
   * 
   * @example
   * RemoveRspDomainServerHoldStatusForGateway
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
   * The ID of the owner of the authorized principal.
   * 
   * @example
   * 1046973331XXXX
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
   * The encoded complete diagnostic message.
   * 
   * @example
   * AQFohtp4aIbaeEXXXXQxNjFDLUIzMzgtNTXXXX05NkFCLUI2RkY5XXXXzAzQQ==
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The cause of the authentication failure. Valid values:
   * - ExplicitDeny: Explicit deny.
   * - ImplicitDeny: Implicit deny.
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

export class DescribeAtiAgentRegisterInfoResponseBodyEndpointsEndpointTransports extends $dara.Model {
  transport?: string[];
  static names(): { [key: string]: string } {
    return {
      transport: 'Transport',
    };
  }

  static types(): { [key: string]: any } {
    return {
      transport: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.transport)) {
      $dara.Model.validateArray(this.transport);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAtiAgentRegisterInfoResponseBodyEndpointsEndpoint extends $dara.Model {
  agentUrl?: string;
  metadataUrl?: string;
  protocol?: string;
  transports?: DescribeAtiAgentRegisterInfoResponseBodyEndpointsEndpointTransports;
  static names(): { [key: string]: string } {
    return {
      agentUrl: 'AgentUrl',
      metadataUrl: 'MetadataUrl',
      protocol: 'Protocol',
      transports: 'Transports',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentUrl: 'string',
      metadataUrl: 'string',
      protocol: 'string',
      transports: DescribeAtiAgentRegisterInfoResponseBodyEndpointsEndpointTransports,
    };
  }

  validate() {
    if(this.transports && typeof (this.transports as any).validate === 'function') {
      (this.transports as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAtiAgentRegisterInfoResponseBodyEndpoints extends $dara.Model {
  endpoint?: DescribeAtiAgentRegisterInfoResponseBodyEndpointsEndpoint[];
  static names(): { [key: string]: string } {
    return {
      endpoint: 'Endpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: { 'type': 'array', 'itemType': DescribeAtiAgentRegisterInfoResponseBodyEndpointsEndpoint },
    };
  }

  validate() {
    if(Array.isArray(this.endpoint)) {
      $dara.Model.validateArray(this.endpoint);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAtiAgentRegisterInfoResponseBodyRejectReason extends $dara.Model {
  /**
   * @remarks
   * The detailed information about the agent registration failure.
   * 
   * @example
   * Invalid status
   */
  message?: string;
  /**
   * @remarks
   * The type of the review failure. Valid values:
   * - ACME_VERIFY_FAILED: ACME verification failed.  
   * - INFO_AUDIT_FAILED: Agent information review failed.
   * 
   * @example
   * ACME_VERIFY_FAILED
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'Message',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAtiAgentRegisterInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about the access denial. This field is returned only when RAM authentication fails.
   */
  accessDeniedDetail?: DescribeAtiAgentRegisterInfoResponseBodyAccessDeniedDetail;
  /**
   * @remarks
   * The capability description of the agent.
   * 
   * @example
   * Payment service
   */
  agentDescription?: string;
  /**
   * @remarks
   * The display name of the agent.
   * 
   * @example
   * Test Agent
   */
  agentDisplayName?: string;
  /**
   * @remarks
   * The endpoint domain name that the agent uses to provide external services.
   * 
   * @example
   * example.com
   */
  agentHost?: string;
  /**
   * @remarks
   * The agent ID. This ID is uniformly allocated by CNNIC after real-name verification. The agent ID serves as the unique identifier that binds the agent to the real-name verified registrant.
   * 
   * @example
   * 019f3672-9705-7a7a-88fd-9a6a211aa5f2
   */
  agentId?: string;
  /**
   * @remarks
   * The agent registration ID. This ID is automatically generated by the Alibaba Cloud ATS platform and is globally unique within the platform. It is generated during the agent registration process. In a multi-step registration process through the API, this ID must be included in all steps to ensure that all steps are associated with the same agent and to complete the registration loop.
   * 
   * @example
   * 2074753647748672512
   */
  agentRegisterInfoId?: string;
  /**
   * @remarks
   * The endpoint subdomain of the agent. In shared domain name mode, this subdomain is used to uniquely identify the agent under the shared parent domain name.
   * 
   * @example
   * agent.example.com
   */
  agentSubHost?: string;
  /**
   * @remarks
   * The agent version.
   * 
   * @example
   * 1.0.1
   */
  agentVersion?: string;
  /**
   * @remarks
   * The ATI name, which is the globally unique identifier in the ATI trust system. Example analysis: ati://v1.0.0.www.example.com.
   * - ati://: The protocol prefix, which identifies this as a resource in the ATI system.
   * - v1.0.0: The agent version number.
   * - www.example.com: The domain name (FQDN) bound to the agent.
   * 
   * @example
   * ati://v1.0.0.www.example.com
   */
  atiName?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp.
   * 
   * @example
   * 1527690629357
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The domain name mode of the agent, which describes the relationship between the access hostname and the identity hostname. In independent domain name mode, the two hostnames are the same. In shared domain name mode, the identity hostname uses an additional subdomain.
   * 
   * @example
   * INDEPENDENT
   */
  domainMode?: string;
  endpoints?: DescribeAtiAgentRegisterInfoResponseBodyEndpoints;
  /**
   * @remarks
   * Ignore this parameter.
   * 
   * @example
   * Ignore
   */
  identityCertSerialNumber?: string;
  /**
   * @remarks
   * The ID of the real-name verified registrant.
   * 
   * @example
   * 2072277378616354816
   */
  registrantId?: string;
  /**
   * @remarks
   * The name of the registrant.
   * 
   * @example
   * John Doe
   */
  registrantName?: string;
  /**
   * @remarks
   * The reason why the agent registration review failed.
   */
  rejectReason?: DescribeAtiAgentRegisterInfoResponseBodyRejectReason;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * Ignore this parameter.
   * 
   * @example
   * Ignore
   */
  serverCertSerialNumber?: string;
  /**
   * @remarks
   * The agent status. Valid values:
   * - Draft: The agent registration form is being filled out and has not been officially submitted. In the draft status, only modification and detail viewing are supported. Other operations are not supported.
   * - Private CA pending issuance: The agent registration has been officially submitted. Alibaba Cloud has completed the ACME DNS-01 pre-check and submitted the registration information and generated DNS records to CNNIC. The system is waiting for CNNIC to approve the application, issue the private CA, and complete the TL sealing.
   * - DNS pending verification: CNNIC has approved the application, issued the private CA certificate, and completed the TL sealing, but the user\"s DNS records have not been verified. The system is waiting for the user to add the corresponding DNS records in domain name resolution and complete the verification.
   * - Active: All processes are completed. The private CA certificate is issued, the TL is sealed, and the DNS records are verified. The agent is activated and can be discovered and trusted by the entire network.
   * - Expired: The agent identity certificate has expired, and the user did not renew the certificate within the validity period.
   * - Revoked: The agent certificate is revoked, the DNS records are cleared, and the agent cannot be discovered or trusted. The agent cannot be restored to the active status.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * Ignore this parameter.
   * 
   * @example
   * Ignore
   */
  trustCard?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * **[Deprecated]**
   */
  trustCardUrl?: string;
  /**
   * @remarks
   * The trust authentication level of the agent. Valid values:
   * - BASIC: Basic authentication.
   * - ENHANCED: Enhanced authentication.
   * - HIGHEST: Highest authentication.
   * 
   * @example
   * BASIC
   */
  trustLevel?: string;
  /**
   * @remarks
   * The update time. The value is a UNIX timestamp.
   * 
   * @example
   * 1527690629357
   */
  updateTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      agentDescription: 'AgentDescription',
      agentDisplayName: 'AgentDisplayName',
      agentHost: 'AgentHost',
      agentId: 'AgentId',
      agentRegisterInfoId: 'AgentRegisterInfoId',
      agentSubHost: 'AgentSubHost',
      agentVersion: 'AgentVersion',
      atiName: 'AtiName',
      createTimestamp: 'CreateTimestamp',
      domainMode: 'DomainMode',
      endpoints: 'Endpoints',
      identityCertSerialNumber: 'IdentityCertSerialNumber',
      registrantId: 'RegistrantId',
      registrantName: 'RegistrantName',
      rejectReason: 'RejectReason',
      requestId: 'RequestId',
      serverCertSerialNumber: 'ServerCertSerialNumber',
      status: 'Status',
      trustCard: 'TrustCard',
      trustCardUrl: 'TrustCardUrl',
      trustLevel: 'TrustLevel',
      updateTimestamp: 'UpdateTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: DescribeAtiAgentRegisterInfoResponseBodyAccessDeniedDetail,
      agentDescription: 'string',
      agentDisplayName: 'string',
      agentHost: 'string',
      agentId: 'string',
      agentRegisterInfoId: 'string',
      agentSubHost: 'string',
      agentVersion: 'string',
      atiName: 'string',
      createTimestamp: 'number',
      domainMode: 'string',
      endpoints: DescribeAtiAgentRegisterInfoResponseBodyEndpoints,
      identityCertSerialNumber: 'string',
      registrantId: 'string',
      registrantName: 'string',
      rejectReason: DescribeAtiAgentRegisterInfoResponseBodyRejectReason,
      requestId: 'string',
      serverCertSerialNumber: 'string',
      status: 'string',
      trustCard: 'string',
      trustCardUrl: 'string',
      trustLevel: 'string',
      updateTimestamp: 'number',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(this.endpoints && typeof (this.endpoints as any).validate === 'function') {
      (this.endpoints as any).validate();
    }
    if(this.rejectReason && typeof (this.rejectReason as any).validate === 'function') {
      (this.rejectReason as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

