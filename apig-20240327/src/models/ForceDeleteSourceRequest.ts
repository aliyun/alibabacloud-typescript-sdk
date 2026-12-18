// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ForceDeleteSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The short-lived confirmation token returned by the preview. This parameter is required when dryRun is set to false.
   * 
   * @example
   * Zm9yY2UgZGVsZXRlIGRvY3VtZW50YXRpb24gdG9rZW4
   */
  confirmationToken?: string;
  /**
   * @remarks
   * Specifies whether to run in preview mode. A value of true indicates preview only. A value of false indicates that the user has verified and confirmed the deletion.
   * 
   * This parameter is required.
   */
  dryRun?: boolean;
  static names(): { [key: string]: string } {
    return {
      confirmationToken: 'confirmationToken',
      dryRun: 'dryRun',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confirmationToken: 'string',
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

