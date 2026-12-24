// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CreateSessionManagedIdentityConfig } from "./CreateSessionManagedIdentityConfig";
import { SessionResourceCredentialOptions } from "./SessionResourceCredentialOptions";
import { SessionNetworkRule } from "./SessionNetworkRule";


export class CreateSessionNetworkConfig extends $dara.Model {
  /**
   * @remarks
   * Allowed outbound destinations. Entries may be IP addresses, CIDR blocks, exact domains, or domains with a left-most wildcard label such as *.example.com. Allow rules take precedence over deny rules.
   * 
   * @example
   * ["api.example.com","10.0.0.0/8"]
   */
  allowOut?: string[];
  /**
   * @remarks
   * Specifies whether unauthenticated public traffic is allowed on the session ingress path. This parameter can only be set during creation. If omitted, the server default is used.
   * 
   * @example
   * false
   */
  allowPublicTraffic?: boolean;
  /**
   * @remarks
   * Denied outbound destinations. Entries accept the same IP, CIDR, and domain formats as allowOut. A matching allow rule takes precedence over a deny rule.
   * 
   * @example
   * ["blocked.example.com","192.168.0.0/16"]
   */
  denyOut?: string[];
  /**
   * @remarks
   * Managed identity configuration supplied at session creation, including the workload identity, signing settings, and optional OAuth configuration. This declaration is not echoed in Session responses.
   * 
   * @example
   * {"workloadIdentityName":"example-workload","role":{"failStrategy":"Block","domains":["*.aliyuncs.com"]}}
   */
  managedIdentity?: CreateSessionManagedIdentityConfig;
  /**
   * @remarks
   * The literal Host header value used when forwarding incoming requests to the sandbox. This parameter can only be set during creation. If omitted or left empty, the Host header remains unchanged. Variable placeholders are not supported.
   * 
   * @example
   * app.example.com
   */
  maskRequestHost?: string;
  /**
   * @remarks
   * Current effective, non-sensitive OAuth options returned by Session read APIs. This field is read-only.
   * 
   * @example
   * {"m2mOptions":{"example-m2m-provider":{"scopes":["read"]}},"userFederationOptions":{}}
   */
  resourceCredentialOptions?: SessionResourceCredentialOptions;
  /**
   * @remarks
   * The request transformation rules configured for exact target hosts. It supports transform.headers and transform.headerValueReplacements.
   * 
   * @example
   * {"api.example.com":[{"transform":{"headers":{"X-Example":"example-value"}}}]}
   */
  rules?: { [key: string]: SessionNetworkRule[] };
  static names(): { [key: string]: string } {
    return {
      allowOut: 'allowOut',
      allowPublicTraffic: 'allowPublicTraffic',
      denyOut: 'denyOut',
      managedIdentity: 'managedIdentity',
      maskRequestHost: 'maskRequestHost',
      resourceCredentialOptions: 'resourceCredentialOptions',
      rules: 'rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowOut: { 'type': 'array', 'itemType': 'string' },
      allowPublicTraffic: 'boolean',
      denyOut: { 'type': 'array', 'itemType': 'string' },
      managedIdentity: CreateSessionManagedIdentityConfig,
      maskRequestHost: 'string',
      resourceCredentialOptions: SessionResourceCredentialOptions,
      rules: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': SessionNetworkRule } },
    };
  }

  validate() {
    if(Array.isArray(this.allowOut)) {
      $dara.Model.validateArray(this.allowOut);
    }
    if(Array.isArray(this.denyOut)) {
      $dara.Model.validateArray(this.denyOut);
    }
    if(this.managedIdentity && typeof (this.managedIdentity as any).validate === 'function') {
      (this.managedIdentity as any).validate();
    }
    if(this.resourceCredentialOptions && typeof (this.resourceCredentialOptions as any).validate === 'function') {
      (this.resourceCredentialOptions as any).validate();
    }
    if(this.rules) {
      $dara.Model.validateMap(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

