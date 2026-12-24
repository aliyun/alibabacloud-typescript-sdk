// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { UpdateSessionManagedIdentityConfig } from "./UpdateSessionManagedIdentityConfig";
import { SessionNetworkRule } from "./SessionNetworkRule";


export class UpdateSessionNetworkConfig extends $dara.Model {
  /**
   * @remarks
   * Allowed outbound destinations. Entries may be IP addresses, CIDR blocks, exact domains, or domains with a left-most wildcard label such as *.example.com. Allow rules take precedence over deny rules.
   */
  allowOut?: string[];
  /**
   * @remarks
   * Denied outbound destinations. Entries accept the same IP, CIDR, and domain formats as allowOut. A matching allow rule takes precedence over a deny rule.
   */
  denyOut?: string[];
  /**
   * @remarks
   * Updates OAuth provider options and user identity for an existing managed identity. Supports m2mOptions, userFederationOptions, userToken and userId through oauth. Workload identity name and role settings cannot be updated.
   */
  managedIdentity?: UpdateSessionManagedIdentityConfig;
  /**
   * @remarks
   * The request transform rules configured by exact target host. If omitted, existing rules are retained. An empty object clears the rules, and a non-empty object replaces them entirely. Null is not supported. transform.headers and transform.headerValueReplacements are supported.
   */
  rules?: { [key: string]: SessionNetworkRule[] };
  static names(): { [key: string]: string } {
    return {
      allowOut: 'allowOut',
      denyOut: 'denyOut',
      managedIdentity: 'managedIdentity',
      rules: 'rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowOut: { 'type': 'array', 'itemType': 'string' },
      denyOut: { 'type': 'array', 'itemType': 'string' },
      managedIdentity: UpdateSessionManagedIdentityConfig,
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
    if(this.rules) {
      $dara.Model.validateMap(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

