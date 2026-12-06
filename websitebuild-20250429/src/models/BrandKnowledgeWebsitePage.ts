// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeWebsitePage extends $dara.Model {
  /**
   * @remarks
   * The time when the web page was captured.
   * 
   * @example
   * 2026-11-26T08:00:00Z
   */
  capturedAt?: string;
  /**
   * @remarks
   * The description displayed when a failure occurs.
   * 
   * @example
   * Failed to fetch the web page
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the existing material with the same URL in the same knowledge base.
   * 
   * @example
   * bkm_example001
   */
  existingMaterialId?: string;
  /**
   * @remarks
   * The final web page address obtained after following redirects.
   * 
   * @example
   * https://example.com/company/about
   */
  finalUrl?: string;
  /**
   * @remarks
   * The business error code when a single-page import fails.
   * 
   * @example
   * BrandKnowledge.ImportFailed
   */
  importErrorCode?: string;
  /**
   * @remarks
   * The description displayed when a single-page import fails.
   * 
   * @example
   * Material quota exceeded
   */
  importErrorMessage?: string;
  /**
   * @remarks
   * The import status of the web page material.
   * 
   * @example
   * SUCCEEDED
   */
  importStatus?: string;
  /**
   * @remarks
   * The ID of the web page in the collection batch.
   * 
   * @example
   * bwp_example001
   */
  pageId?: string;
  /**
   * @remarks
   * The fetch result of the web page.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The title of the web page or content.
   * 
   * @example
   * About Sample Technology
   */
  title?: string;
  /**
   * @remarks
   * The original web page address.
   * 
   * @example
   * https://example.com/about
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      capturedAt: 'CapturedAt',
      errorMessage: 'ErrorMessage',
      existingMaterialId: 'ExistingMaterialId',
      finalUrl: 'FinalUrl',
      importErrorCode: 'ImportErrorCode',
      importErrorMessage: 'ImportErrorMessage',
      importStatus: 'ImportStatus',
      pageId: 'PageId',
      status: 'Status',
      title: 'Title',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capturedAt: 'string',
      errorMessage: 'string',
      existingMaterialId: 'string',
      finalUrl: 'string',
      importErrorCode: 'string',
      importErrorMessage: 'string',
      importStatus: 'string',
      pageId: 'string',
      status: 'string',
      title: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

