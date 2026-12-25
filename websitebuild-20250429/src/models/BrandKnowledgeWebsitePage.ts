// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeWebsitePage extends $dara.Model {
  /**
   * @example
   * 2026-11-26T08:00:00Z
   */
  capturedAt?: string;
  /**
   * @example
   * 网页读取失败
   */
  errorMessage?: string;
  /**
   * @example
   * bkm_example001
   */
  existingMaterialId?: string;
  /**
   * @example
   * https://example.com/company/about
   */
  finalUrl?: string;
  /**
   * @example
   * BrandKnowledge.ImportFailed
   */
  importErrorCode?: string;
  /**
   * @example
   * 资料额度已满
   */
  importErrorMessage?: string;
  /**
   * @example
   * SUCCEEDED
   */
  importStatus?: string;
  /**
   * @example
   * bwp_example001
   */
  pageId?: string;
  /**
   * @example
   * READY
   */
  status?: string;
  /**
   * @example
   * 关于示例科技
   */
  title?: string;
  /**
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

