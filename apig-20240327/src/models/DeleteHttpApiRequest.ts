// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteHttpApiRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure idempotence. If you use the same client token and request parameters to repeatedly call this operation on the same HTTP API, the system returns the result of the first successful call.
   * 
   * @example
   * delete-http-api-client-token-001
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run. If you set this parameter to true, the system performs all synchronous checks that are identical to those in an actual deletion, including deletion admission checks such as preventing the deletion of published APIs. However, the system does not delete the API, clean up any associated configurations, or produce side effects. If this parameter is left empty or set to false, the behavior is the same as that of the existing version.
   */
  dryRun?: boolean;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      dryRun: 'dryRun',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

