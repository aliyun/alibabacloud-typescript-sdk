// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveUserFromVpcEndpointServiceRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must make sure that the value is unique among different requests. **ClientToken** supports only ASCII characters.
   * 
   * @example
   * 0c593ea1-3bea-11e9-b96b-88e9fe637760
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run for the request. Valid values:
   * 
   * - **true**: The system performs a dry run without removing the user from the service whitelist. The system checks whether your AccessKey pair is valid, whether the Resource Access Management (RAM) user has the required authorization, and whether the required parameters are specified. If the request fails the dry run, the system returns the corresponding error. If the request passes the dry run, the system returns the `DryRunOperation` error code.
   * 
   * - **false** (default): The system sends a normal request. If the request passes the dry run, the system returns a 2xx HTTP status code and removes the user from the service whitelist.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The region ID of the service whitelist to be removed. You can invoke the [DescribeRegions](https://help.aliyun.com/document_detail/120468.html) operation to query region IDs.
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
   * - *
   * - acs:ram:*:<Alibaba Cloud account UID>:*
   * Specify either UserARN or UserId. UserARN is recommended.
   * 
   * Note: If you enter an Alibaba Cloud account UID for UserARN, the system automatically converts it to the ARN format. For example, if you enter 1234567890, the system automatically converts it to acs:ram:*:1234567890:*.
   * Note: If you specify both UserId and UserARN, they must be semantically consistent. For example, if UserId is set to 1234567890 and UserARN is also specified, UserARN must be acs:ram:*:1234567890:* or 1234567890.
   * 
   * @example
   * acs:ram:*:1234567890:*
   */
  userARN?: string;
  /**
   * @remarks
   * The service whitelist in UID format. Enter the UID of the Alibaba Cloud account from which you want to revoke authorization.
   * Specify either UserARN or UserId. UserARN is recommended.
   * 
   * Note: If you specify both UserId and UserARN, they must be semantically consistent. For example, if UserId is set to 1234567890 and UserARN is also specified, UserARN must be acs:ram:*:1234567890:* or 1234567890.
   * 
   * @example
   * 12345678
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

