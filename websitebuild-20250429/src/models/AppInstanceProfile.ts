// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AppInstanceProfileIndependentDeployment extends $dara.Model {
  /**
   * @remarks
   * Specifies whether a retry is allowed after the independent server fails to be enabled.
   */
  canRetry?: boolean;
  /**
   * @remarks
   * The deployment area code of the independent server.
   * 
   * @example
   * HongKong
   */
  deployArea?: string;
  /**
   * @remarks
   * The DNS record type used when binding a domain name to the independent IP address.
   * 
   * @example
   * A
   */
  dnsRecordType?: string;
  /**
   * @remarks
   * The eligibility status of the independent server. Valid values: UPGRADE_REQUIRED: A version upgrade is required. AVAILABLE: The feature can be enabled. UNAVAILABLE: The feature is currently unavailable.
   * 
   * @example
   * AVAILABLE
   */
  eligibility?: string;
  /**
   * @remarks
   * The status of the independent server. Valid values: NOT_ENABLED: Not enabled. ENABLING: Enabling. ACTIVE: Enabled. FAILED: Enabling failed.
   * 
   * @example
   * ACTIVE
   */
  enableStatus?: string;
  /**
   * @remarks
   * The independent IP address assigned after the independent server is enabled.
   * 
   * @example
   * 203.0.113.10
   */
  independentIp?: string;
  /**
   * @remarks
   * The unified display specification of the independent server, which does not represent the real-time resource usage of the container.
   * 
   * @example
   * 2 vCPUs and 2 GB memory
   */
  serverSpec?: string;
  /**
   * @remarks
   * The ID of the task to enable the independent server.
   * 
   * @example
   * 17
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      canRetry: 'CanRetry',
      deployArea: 'DeployArea',
      dnsRecordType: 'DnsRecordType',
      eligibility: 'Eligibility',
      enableStatus: 'EnableStatus',
      independentIp: 'IndependentIp',
      serverSpec: 'ServerSpec',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canRetry: 'boolean',
      deployArea: 'string',
      dnsRecordType: 'string',
      eligibility: 'string',
      enableStatus: 'string',
      independentIp: 'string',
      serverSpec: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AppInstanceProfileSiteBrand extends $dara.Model {
  /**
   * @remarks
   * The object key of the logo saved for the current site. This field is optional.
   * 
   * @example
   * native-brand/prod/WS20261206090000000001/0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef.png
   */
  logoRef?: string;
  /**
   * @remarks
   * The short-lived logo preview URL for console display. Use LogoRef for persistent configuration. This field is optional.
   * 
   * @example
   * https://assets.example.com/native-brand/prod/WS20261206090000000001/0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef.png?Expires=1796546700&Signature=example-signature
   */
  logoUrl?: string;
  /**
   * @remarks
   * The brand name.
   * 
   * @example
   * Sample brand
   */
  name?: string;
  /**
   * @remarks
   * The revision number of the brand configuration.
   * 
   * @example
   * 2
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      logoRef: 'LogoRef',
      logoUrl: 'LogoUrl',
      name: 'Name',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logoRef: 'string',
      logoUrl: 'string',
      name: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AppInstanceProfile extends $dara.Model {
  /**
   * @remarks
   * The application type code. For example, PC_WebSite indicates a PC website.
   * 
   * @example
   * PC_WebSite
   */
  applicationType?: string;
  /**
   * @remarks
   * The display name of the application type.
   * 
   * @example
   * PC website
   */
  applicationTypeText?: string;
  /**
   * @remarks
   * The business identifier of the application instance.
   * 
   * @example
   * WS_SITE_1
   */
  bizId?: string;
  /**
   * @remarks
   * The audit status.
   * 
   * @example
   * 1
   */
  caseAuditStatus?: string;
  /**
   * @remarks
   * The listing status.
   * 
   * @example
   * online
   */
  caseShelfStatus?: string;
  /**
   * @remarks
   * The ID of the ChatBI BuildSchemaIndex asynchronous task.
   * 
   * @example
   * task-1
   */
  chatbiTaskId?: string;
  /**
   * @remarks
   * The status of the ChatBI BuildSchemaIndex task. Valid values: running, finish, and failed.
   * 
   * @example
   * finish
   */
  chatbiTaskStatus?: string;
  /**
   * @remarks
   * The commodity code of the order.
   * 
   * @example
   * domain_website_public_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * The customer service contact information or instructions.
   * 
   * @example
   * support@example.com
   */
  customerService?: string;
  /**
   * @remarks
   * The deployment area code of the application.
   * 
   * @example
   * HongKong
   */
  deployArea?: string;
  /**
   * @remarks
   * The ICP filing number of the bound custom domain name. Multiple ICP filing numbers are separated by commas.
   * 
   * @example
   * 京ICP备12345678号-1
   */
  icpbaNo?: string;
  /**
   * @remarks
   * The independent server information. This information is calculated in real time by DescribeAppInstance and ListAppInstances in default mode, and is not populated in the lightweight list for content creation.
   */
  independentDeployment?: AppInstanceProfileIndependentDeployment;
  /**
   * @remarks
   * The ID of the associated Lingxiao instance.
   * 
   * @example
   * lx-1
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether the current user is included in the canary release whitelist for the ChatBI feature.
   */
  openChatBi?: boolean;
  /**
   * @remarks
   * The order time in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-09-17 10:30:00
   */
  ordTime?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * order-1
   */
  orderId?: string;
  /**
   * @remarks
   * The payment time in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-09-17 10:35:00
   */
  payTime?: string;
  /**
   * @remarks
   * The URL used to access the application preview page.
   * 
   * @example
   * https://example.com/preview
   */
  previewUrl?: string;
  /**
   * @remarks
   * The current product edition of the instance. This field is optional. Valid values: YUNQI_NATIVE and WXZ_1_0. This field is different from the SiteVersion field of the subscription plan.
   * 
   * @example
   * YUNQI_NATIVE
   */
  productEdition?: string;
  /**
   * @remarks
   * The revision number used for concurrent updates of the product edition. This field is optional. The partner details return 0 for null values.
   * 
   * @example
   * 3
   */
  productEditionRevision?: number;
  /**
   * @remarks
   * The SEO site configuration identifier.
   * 
   * @example
   * seo-site-1
   */
  seoSite?: string;
  /**
   * @remarks
   * The switch for the share rendering watermark. Valid values: 1: Enabled. 0: Disabled. This field is empty if not configured.
   * 
   * @example
   * 1
   */
  shareRenderWatermark?: string;
  /**
   * @remarks
   * The direct logon URL of the native site. This field is optional when the site is not deployed, not bound, or unavailable for external queries.
   * 
   * @example
   * https://site.example.com/login
   */
  siteAccessUrl?: string;
  /**
   * @remarks
   * The brand configuration of the bound native site. This field is optional when the site is not deployed or unavailable for external queries.
   */
  siteBrand?: AppInstanceProfileSiteBrand;
  /**
   * @remarks
   * The site version code.
   * 
   * @example
   * Max_Edition
   */
  siteVersion?: string;
  /**
   * @remarks
   * The display name of the site version, including the deployment area.
   * 
   * @example
   * Flagship Edition [Hong Kong]
   */
  siteVersionText?: string;
  /**
   * @remarks
   * The creation or synchronization source identifier.
   * 
   * @example
   * MARKET_CLOUD_DREAM
   */
  source?: string;
  /**
   * @remarks
   * The ETag identifier of the current application template.
   * 
   * @example
   * etag-1
   */
  templateEtag?: string;
  /**
   * @remarks
   * The ID of the template used by the current application.
   * 
   * @example
   * tpl-1
   */
  templateId?: string;
  /**
   * @remarks
   * The upgrade status of the instance. Valid values: DOING: Upgrading. SUCC: Upgrade succeeded. FAIL: Upgrade failed.
   * 
   * @example
   * SUCC
   */
  upgradeStatus?: string;
  static names(): { [key: string]: string } {
    return {
      applicationType: 'ApplicationType',
      applicationTypeText: 'ApplicationTypeText',
      bizId: 'BizId',
      caseAuditStatus: 'CaseAuditStatus',
      caseShelfStatus: 'CaseShelfStatus',
      chatbiTaskId: 'ChatbiTaskId',
      chatbiTaskStatus: 'ChatbiTaskStatus',
      commodityCode: 'CommodityCode',
      customerService: 'CustomerService',
      deployArea: 'DeployArea',
      icpbaNo: 'IcpbaNo',
      independentDeployment: 'IndependentDeployment',
      instanceId: 'InstanceId',
      openChatBi: 'OpenChatBi',
      ordTime: 'OrdTime',
      orderId: 'OrderId',
      payTime: 'PayTime',
      previewUrl: 'PreviewUrl',
      productEdition: 'ProductEdition',
      productEditionRevision: 'ProductEditionRevision',
      seoSite: 'SeoSite',
      shareRenderWatermark: 'ShareRenderWatermark',
      siteAccessUrl: 'SiteAccessUrl',
      siteBrand: 'SiteBrand',
      siteVersion: 'SiteVersion',
      siteVersionText: 'SiteVersionText',
      source: 'Source',
      templateEtag: 'TemplateEtag',
      templateId: 'TemplateId',
      upgradeStatus: 'UpgradeStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationType: 'string',
      applicationTypeText: 'string',
      bizId: 'string',
      caseAuditStatus: 'string',
      caseShelfStatus: 'string',
      chatbiTaskId: 'string',
      chatbiTaskStatus: 'string',
      commodityCode: 'string',
      customerService: 'string',
      deployArea: 'string',
      icpbaNo: 'string',
      independentDeployment: AppInstanceProfileIndependentDeployment,
      instanceId: 'string',
      openChatBi: 'boolean',
      ordTime: 'string',
      orderId: 'string',
      payTime: 'string',
      previewUrl: 'string',
      productEdition: 'string',
      productEditionRevision: 'number',
      seoSite: 'string',
      shareRenderWatermark: 'string',
      siteAccessUrl: 'string',
      siteBrand: AppInstanceProfileSiteBrand,
      siteVersion: 'string',
      siteVersionText: 'string',
      source: 'string',
      templateEtag: 'string',
      templateId: 'string',
      upgradeStatus: 'string',
    };
  }

  validate() {
    if(this.independentDeployment && typeof (this.independentDeployment as any).validate === 'function') {
      (this.independentDeployment as any).validate();
    }
    if(this.siteBrand && typeof (this.siteBrand as any).validate === 'function') {
      (this.siteBrand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

