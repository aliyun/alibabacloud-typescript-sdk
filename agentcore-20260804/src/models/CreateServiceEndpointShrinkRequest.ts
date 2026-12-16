// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateServiceEndpointShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The name, routing target, and invocation authentication configuration of the service endpoint to be created, as well as the optional initial elasticity configuration and public inbound access switch.
   */
  bodyShrink?: string;
  /**
   * @remarks
   * Required when elasticity initialization is included and verified by the server. The same retry reuses the token and the original request. If the logical content changes, use a new token. The same token with different content returns InvalidParameter. The token must be 1 to 128 characters in length and can contain English letters, digits, periods (.), underscores (_), colons (:), and hyphens (-). The scope is the tenant and workspace. The receipt is retained for 7 days from the time of successful acceptance. Replays do not extend the period. After expiration, it is re-verified as a new submission.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      bodyShrink: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyShrink: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

