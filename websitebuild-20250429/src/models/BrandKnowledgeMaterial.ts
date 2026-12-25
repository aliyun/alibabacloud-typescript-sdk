// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeMaterial extends $dara.Model {
  /**
   * @example
   * bkd_example001
   */
  currentDocumentId?: string;
  enabled?: boolean;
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
   * bkb_example001
   */
  knowledgeBaseId?: string;
  /**
   * @example
   * bkm_example001
   */
  materialId?: string;
  /**
   * @example
   * 官网产品介绍
   */
  name?: string;
  /**
   * @example
   * bkd_example002
   */
  pendingDocumentId?: string;
  /**
   * @example
   * WEB
   */
  sourceType?: string;
  /**
   * @example
   * https://example.com/about
   */
  sourceUrl?: string;
  /**
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @example
   * 2
   */
  version?: number;
  /**
   * @example
   * WS20261126000000000001
   */
  websiteId?: string;
  static names(): { [key: string]: string } {
    return {
      currentDocumentId: 'CurrentDocumentId',
      enabled: 'Enabled',
      importErrorMessage: 'ImportErrorMessage',
      importStatus: 'ImportStatus',
      knowledgeBaseId: 'KnowledgeBaseId',
      materialId: 'MaterialId',
      name: 'Name',
      pendingDocumentId: 'PendingDocumentId',
      sourceType: 'SourceType',
      sourceUrl: 'SourceUrl',
      status: 'Status',
      version: 'Version',
      websiteId: 'WebsiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentDocumentId: 'string',
      enabled: 'boolean',
      importErrorMessage: 'string',
      importStatus: 'string',
      knowledgeBaseId: 'string',
      materialId: 'string',
      name: 'string',
      pendingDocumentId: 'string',
      sourceType: 'string',
      sourceUrl: 'string',
      status: 'string',
      version: 'number',
      websiteId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

