// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitImageGenerationTaskForPartnerRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * partner-image-request-0001
   */
  clientToken?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * [{"prompt":"A bright cafe interior with wooden tables","size":"2048*1536"}]
   */
  items?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * false
   */
  measure?: boolean;
  /**
   * @example
   * site-example
   */
  siteId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      items: 'Items',
      measure: 'Measure',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      items: 'string',
      measure: 'boolean',
      siteId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

