// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddTenantUsersRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body. The users field is a non-empty list of users. Each item must include an accountName. If the account name is prefixed with ALIYUN$ or RAM$, the user is added by account name. For other accounts, an accountId must also be provided. The roles field is an optional list of tenant role names.
   * 
   * @example
   * {"users":[{"accountName":"RAM$example-owner@example.com:analyst","roles":["example_reader"]}]}
   */
  body?: string;
  /**
   * @remarks
   * The region ID. If omitted, the region of the current request is used.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The MaxCompute tenant ID. If omitted, the tenant of the current caller is used.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

