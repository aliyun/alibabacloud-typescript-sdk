// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddUserToVpcEndpointServiceRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must make sure that it is unique among different requests. **ClientToken** can contain only ASCII characters.
   * 
   * @example
   * 0c593ea1-3bea-11e9-b96b-88e9fe637760
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. Valid values:
   * - **true**: performs a dry run and does not add the account to the service whitelist. The system checks whether the required parameters are specified, the request format is valid, and the service limits are met. If the request fails the check, the corresponding error is returned. If the request passes the check, the `DryRunOperation` error code is returned.
   * - **false** (default): sends a regular request. If the request passes the check, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the region where you want to add an account to the service whitelist. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/120468.html) operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * eu-west-1
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the endpoint service.
   * 
   * This parameter is required.
   * 
   * @example
   * epsrv-hp3vpx8yqxblby3i****
   */
  serviceId?: string;
  /**
   * @remarks
   * The service whitelist in ARN format. Valid values:
   * - `*`: grants permissions to all Alibaba Cloud accounts.
   * - `acs:ram:*:<Alibaba Cloud account UID>:*` (the Alibaba Cloud account UID is the UID of the Alibaba Cloud account): grants permissions to a specified Alibaba Cloud account, including all RAM users, groups, and roles under the account. Currently, only authorization at the Alibaba Cloud account granularity is supported, and granular access control for RAM users, groups, or roles is not supported.
   * 
   * Specify either UserARN or UserId. We recommend that you use UserARN.
   * 
   * >Notice: If the input for UserARN is an Alibaba Cloud account UID, the system will automatically transform it to the ARN format. For example, if you enter 1234567890, the system will automatically transform it to `acs:ram:*:1234567890:*`.
   * 
   * >Notice: If you specify the Settings for both UserId and UserARN, their semantics must be consistent. For example, if the UserId Settings is 1234567890 and you also specify the UserARN Settings, the UserARN Settings must be `acs:ram:*:1234567890:*` or 1234567890.
   * 
   * @example
   * acs:ram:*:1234567890:*
   */
  userARN?: string;
  /**
   * @remarks
   * The service whitelist in UID format. Enter the UID of the Alibaba Cloud account.
   * 
   * Specify either UserARN or UserId. We recommend that you use UserARN.
   * 
   * >Notice: If both UserId and UserARN are specified, they must be semantically consistent. For example, if UserId is set to 1234567890 and UserARN is also specified, UserARN must be `acs:ram:*:1234567890:*` or 1234567890.
   * 
   * @example
   * 1234567890
   */
  userId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      regionId: 'RegionId',
      serviceId: 'ServiceId',
      userARN: 'UserARN',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      regionId: 'string',
      serviceId: 'string',
      userARN: 'string',
      userId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

