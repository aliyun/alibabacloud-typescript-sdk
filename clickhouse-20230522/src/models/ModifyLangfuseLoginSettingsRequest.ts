// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyLangfuseLoginSettingsRequest extends $dara.Model {
  /**
   * @remarks
   * The Langfuse instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * lfs-bp1*****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to disable registration through the Langfuse UI. Valid values:
   * - true: Registration is disabled.
   * - false: Registration is allowed.
   * 
   * This parameter is required.
   */
  disableSignup?: boolean;
  /**
   * @remarks
   * Specifies whether to disable username and password logon. Valid values:
   * - true: Username and password logon is disabled.
   * - false: Username and password logon is allowed.
   * If username and password logon is disabled, users can log on only through SSO.
   * 
   * This parameter is required.
   */
  disableUsernamePassword?: boolean;
  /**
   * @remarks
   * The type of the logon endpoint. This parameter determines whether the SSO callback base URL uses a public endpoint or a VPC internal endpoint. Valid values:
   * - public: public network.
   * - vpc: VPC internal network.
   * The value is case-insensitive.
   * 
   * This parameter is required.
   * 
   * @example
   * public
   */
  loginEndpointType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      disableSignup: 'DisableSignup',
      disableUsernamePassword: 'DisableUsernamePassword',
      loginEndpointType: 'LoginEndpointType',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      disableSignup: 'boolean',
      disableUsernamePassword: 'boolean',
      loginEndpointType: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

