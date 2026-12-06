// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AppLoginFlowNext extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the verification code, in ISO 8601 UTC format. This is returned only during the challenge stage.
   * 
   * @example
   * 2026-12-06T08:45:00Z
   */
  codeExpiresAt?: string;
  /**
   * @remarks
   * The current verification code generation, which is initially 0. Pass it as is to ExpectedGeneration when submitting the next step.
   * 
   * @example
   * 1
   */
  generation?: number;
  /**
   * @remarks
   * The remaining seconds until a code can be resent. This is returned when a code-sending step already exists.
   * 
   * @example
   * 60
   */
  resendAfterSeconds?: number;
  /**
   * @remarks
   * The submittable steps for the current stage. Resending still requires meeting the cooldown period. An empty array is returned in the terminal state.
   */
  steps?: string[];
  static names(): { [key: string]: string } {
    return {
      codeExpiresAt: 'CodeExpiresAt',
      generation: 'Generation',
      resendAfterSeconds: 'ResendAfterSeconds',
      steps: 'Steps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeExpiresAt: 'string',
      generation: 'number',
      resendAfterSeconds: 'number',
      steps: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.steps)) {
      $dara.Model.validateArray(this.steps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AppLoginFlow extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the logon flow, in ISO 8601 UTC format.
   * 
   * @example
   * 2026-12-06T08:50:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * The logon flow ID, which is passed back as FlowId in subsequent requests.
   * 
   * @example
   * 3ef1fb5b-ddcf-4050-b3e2-294cc8fa4538
   */
  id?: string;
  /**
   * @remarks
   * The allowed logon methods, with code supported in the initial version.
   */
  methods?: string[];
  /**
   * @remarks
   * The steps that can be submitted for the current flow and their validation information. To continue the logon, select a value from `Steps` as `Step` and pass `Generation` as is to `ExpectedGeneration`. When the flow ends, `Steps` is empty.
   */
  next?: AppLoginFlowNext;
  static names(): { [key: string]: string } {
    return {
      expiresAt: 'ExpiresAt',
      id: 'Id',
      methods: 'Methods',
      next: 'Next',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAt: 'string',
      id: 'string',
      methods: { 'type': 'array', 'itemType': 'string' },
      next: AppLoginFlowNext,
    };
  }

  validate() {
    if(Array.isArray(this.methods)) {
      $dara.Model.validateArray(this.methods);
    }
    if(this.next && typeof (this.next as any).validate === 'function') {
      (this.next as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

