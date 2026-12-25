// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeProfileAnalysis } from "./BrandKnowledgeProfileAnalysis";
import { BrandKnowledgeProfileEvidence } from "./BrandKnowledgeProfileEvidence";
import { BrandKnowledgeWebsitePage } from "./BrandKnowledgeWebsitePage";


export class BrandKnowledgeWebsiteTask extends $dara.Model {
  analysis?: BrandKnowledgeProfileAnalysis;
  /**
   * @example
   * SUCCEEDED
   */
  analysisStatus?: string;
  /**
   * @example
   * 示例科技
   */
  brandName?: string;
  /**
   * @example
   * SPECIFIED_URLS
   */
  captureScope?: string;
  /**
   * @example
   * 2026-12-11T04:00:00Z
   */
  deadlineAt?: string;
  /**
   * @example
   * 面向企业提供软件服务
   */
  description?: string;
  /**
   * @example
   * GEO_BRAND_OFFICIAL_SITE_UNREADABLE
   */
  errorCode?: string;
  /**
   * @example
   * 网页读取失败
   */
  errorMessage?: string;
  evidence?: BrandKnowledgeProfileEvidence[];
  /**
   * @example
   * ["示例科技"]
   */
  identifierList?: string[];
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
   * SUCCEEDED
   */
  latestAnalysisStatus?: string;
  /**
   * @example
   * SUCCEEDED
   */
  latestFetchStatus?: string;
  /**
   * @example
   * SUCCEEDED
   */
  latestImportStatus?: string;
  pages?: BrandKnowledgeWebsitePage[];
  /**
   * @example
   * COMPLETE
   */
  phase?: string;
  platformFallback?: boolean;
  /**
   * @example
   * bkm_example001
   */
  refreshMaterialId?: string;
  /**
   * @example
   * {"brandName":"示例科技","description":"面向企业提供协同软件","competitors":[],"unknowns":[],"sourcePageIds":["page_example001"]}
   */
  researchJson?: string;
  /**
   * @example
   * 已确认主营业务，暂未找到可核实的公司主体名称。
   */
  researchReason?: string;
  /**
   * @example
   * PARTIAL
   */
  researchStatus?: string;
  /**
   * @example
   * CUSTOM
   */
  sourceDomainType?: string;
  /**
   * @example
   * https://example.com/about
   */
  sourceUrl?: string;
  /**
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @example
   * bwb_example001
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      analysis: 'Analysis',
      analysisStatus: 'AnalysisStatus',
      brandName: 'BrandName',
      captureScope: 'CaptureScope',
      deadlineAt: 'DeadlineAt',
      description: 'Description',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      evidence: 'Evidence',
      identifierList: 'IdentifierList',
      importStatus: 'ImportStatus',
      knowledgeBaseId: 'KnowledgeBaseId',
      latestAnalysisStatus: 'LatestAnalysisStatus',
      latestFetchStatus: 'LatestFetchStatus',
      latestImportStatus: 'LatestImportStatus',
      pages: 'Pages',
      phase: 'Phase',
      platformFallback: 'PlatformFallback',
      refreshMaterialId: 'RefreshMaterialId',
      researchJson: 'ResearchJson',
      researchReason: 'ResearchReason',
      researchStatus: 'ResearchStatus',
      sourceDomainType: 'SourceDomainType',
      sourceUrl: 'SourceUrl',
      status: 'Status',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysis: BrandKnowledgeProfileAnalysis,
      analysisStatus: 'string',
      brandName: 'string',
      captureScope: 'string',
      deadlineAt: 'string',
      description: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      evidence: { 'type': 'array', 'itemType': BrandKnowledgeProfileEvidence },
      identifierList: { 'type': 'array', 'itemType': 'string' },
      importStatus: 'string',
      knowledgeBaseId: 'string',
      latestAnalysisStatus: 'string',
      latestFetchStatus: 'string',
      latestImportStatus: 'string',
      pages: { 'type': 'array', 'itemType': BrandKnowledgeWebsitePage },
      phase: 'string',
      platformFallback: 'boolean',
      refreshMaterialId: 'string',
      researchJson: 'string',
      researchReason: 'string',
      researchStatus: 'string',
      sourceDomainType: 'string',
      sourceUrl: 'string',
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    if(this.analysis && typeof (this.analysis as any).validate === 'function') {
      (this.analysis as any).validate();
    }
    if(Array.isArray(this.evidence)) {
      $dara.Model.validateArray(this.evidence);
    }
    if(Array.isArray(this.identifierList)) {
      $dara.Model.validateArray(this.identifierList);
    }
    if(Array.isArray(this.pages)) {
      $dara.Model.validateArray(this.pages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

