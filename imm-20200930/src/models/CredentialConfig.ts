// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CredentialConfigChain extends $dara.Model {
  /**
   * @remarks
   * The ID of the account that provides authorization.
   * 
   * @example
   * 10232100246xxxxx
   */
  assumeRoleFor?: string;
  /**
   * @remarks
   * The RAM role that is allowed to be assumed.
   * 
   * @example
   * AliyunOSSRole
   */
  role?: string;
  /**
   * @remarks
   * The role type. Valid values:
   * - user: Alibaba Cloud account.
   * - service: Alibaba Cloud service.
   * 
   * @example
   * user
   */
  roleType?: string;
  static names(): { [key: string]: string } {
    return {
      assumeRoleFor: 'AssumeRoleFor',
      role: 'Role',
      roleType: 'RoleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assumeRoleFor: 'string',
      role: 'string',
      roleType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CredentialConfig extends $dara.Model {
  /**
   * @remarks
   * The list of authorization chains. All roles in the array must be granted the `sts:AssumeRole` permission. Only the last role in the array requires additional permissions for actual access, such as read and write permissions on OSS. You can grant permissions in the Resource Access Management (RAM) console.
   */
  chain?: CredentialConfigChain[];
  /**
   * @remarks
   * The access policy required for the role specified by the ServiceRole parameter, such as a policy that allows access to OSS. This parameter is optional.
   * 
   * @example
   * {"Statement": [{"Action": "oss:*","Effect": "Allow","Resource": "*"}],"Version": "1"}
   */
  policy?: string;
  /**
   * @remarks
   * The service role. The account that calls the IMM API operation must create a role that has the `sts:AssumeRole` permission. You can configure the role in the Resource Access Management (RAM) console.
   * 
   * @example
   * AliyunSTSAssumeForIMMServiceRole
   */
  serviceRole?: string;
  static names(): { [key: string]: string } {
    return {
      chain: 'Chain',
      policy: 'Policy',
      serviceRole: 'ServiceRole',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chain: { 'type': 'array', 'itemType': CredentialConfigChain },
      policy: 'string',
      serviceRole: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.chain)) {
      $dara.Model.validateArray(this.chain);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

