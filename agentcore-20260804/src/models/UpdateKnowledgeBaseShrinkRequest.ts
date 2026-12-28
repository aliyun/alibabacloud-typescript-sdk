// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeBaseShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Provide at least one field to be updated. Unprovided fields remain unchanged. For the description field, passing an empty string clears the description, while omitting it leaves the description unmodified.
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
  /**
   * @remarks
   * Optional. For the same knowledge base, a retry with the same clientToken and identical update content returns the accepted result without further modification. If the content differs, an IdempotencyConflict error is returned.
   * 
   * @example
   * kb-update-001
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

