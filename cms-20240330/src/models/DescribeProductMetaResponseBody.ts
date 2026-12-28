// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProductMetaResponseBodyProductCodesEventMetaProducts extends $dara.Model {
  /**
   * @remarks
   * The description of the system event product. The language is specified by aliyunLang.
   * 
   * @example
   * Elastic Compute Service (ECS)
   */
  description?: string;
  /**
   * @remarks
   * The product identifier on the system event side.
   * 
   * @example
   * ECS
   */
  product?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      product: 'product',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      product: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodesEventMeta extends $dara.Model {
  /**
   * @remarks
   * The list of system event products under the Alibaba Cloud service.
   */
  products?: DescribeProductMetaResponseBodyProductCodesEventMetaProducts[];
  static names(): { [key: string]: string } {
    return {
      products: 'products',
    };
  }

  static types(): { [key: string]: any } {
    return {
      products: { 'type': 'array', 'itemType': DescribeProductMetaResponseBodyProductCodesEventMetaProducts },
    };
  }

  validate() {
    if(Array.isArray(this.products)) {
      $dara.Model.validateArray(this.products);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodesInspectionMetaNamespaces extends $dara.Model {
  /**
   * @remarks
   * The inspection category code corresponding to the inspection namespace entry.
   * 
   * @example
   * ecs
   */
  category?: string;
  /**
   * @remarks
   * The display name of the inspection namespace entry.
   * 
   * @example
   * Elastic Compute Service (ECS)
   */
  displayName?: string;
  /**
   * @remarks
   * The list of entity type identifiers associated with the inspection entry.
   */
  entityTypes?: string[];
  /**
   * @remarks
   * The namespace identifier of the inspection entry.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * The code of the Alibaba Cloud service to which the inspection namespace belongs. For example, for Elastic Compute Service (ECS), ecs is an indicative value when this field is present. The current implementation may omit this field. Read the product code from the outer productCodes[].productCode instead.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'category',
      displayName: 'displayName',
      entityTypes: 'entityTypes',
      namespace: 'namespace',
      productCode: 'productCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      displayName: 'string',
      entityTypes: { 'type': 'array', 'itemType': 'string' },
      namespace: 'string',
      productCode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entityTypes)) {
      $dara.Model.validateArray(this.entityTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodesInspectionMeta extends $dara.Model {
  /**
   * @remarks
   * The list of inspection namespace entries under the Alibaba Cloud service.
   */
  namespaces?: DescribeProductMetaResponseBodyProductCodesInspectionMetaNamespaces[];
  static names(): { [key: string]: string } {
    return {
      namespaces: 'namespaces',
    };
  }

  static types(): { [key: string]: any } {
    return {
      namespaces: { 'type': 'array', 'itemType': DescribeProductMetaResponseBodyProductCodesInspectionMetaNamespaces },
    };
  }

  validate() {
    if(Array.isArray(this.namespaces)) {
      $dara.Model.validateArray(this.namespaces);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodesMetricMetaNamespacesCategories extends $dara.Model {
  /**
   * @remarks
   * The product specification category code under the metric namespace.
   * 
   * @example
   * ecs
   */
  category?: string;
  /**
   * @remarks
   * The description of the product specification category. The language is specified by aliyunLang.
   * 
   * @example
   * Elastic Compute Service (ECS)
   */
  description?: string;
  /**
   * @remarks
   * The list of entity type identifiers associated with the metric category.
   */
  entityTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      category: 'category',
      description: 'description',
      entityTypes: 'entityTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      description: 'string',
      entityTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.entityTypes)) {
      $dara.Model.validateArray(this.entityTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodesMetricMetaNamespaces extends $dara.Model {
  /**
   * @remarks
   * The list of product specification categories under the metric namespace.
   */
  categories?: DescribeProductMetaResponseBodyProductCodesMetricMetaNamespacesCategories[];
  /**
   * @remarks
   * The description of the metric namespace. The language is specified by aliyunLang.
   * 
   * @example
   * Elastic Compute Service (ECS)
   */
  description?: string;
  /**
   * @remarks
   * The identifier of the metric namespace for the Alibaba Cloud service.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  static names(): { [key: string]: string } {
    return {
      categories: 'categories',
      description: 'description',
      namespace: 'namespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categories: { 'type': 'array', 'itemType': DescribeProductMetaResponseBodyProductCodesMetricMetaNamespacesCategories },
      description: 'string',
      namespace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.categories)) {
      $dara.Model.validateArray(this.categories);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodesMetricMeta extends $dara.Model {
  /**
   * @remarks
   * The list of metric namespaces for the Alibaba Cloud service.
   */
  namespaces?: DescribeProductMetaResponseBodyProductCodesMetricMetaNamespaces[];
  static names(): { [key: string]: string } {
    return {
      namespaces: 'namespaces',
    };
  }

  static types(): { [key: string]: any } {
    return {
      namespaces: { 'type': 'array', 'itemType': DescribeProductMetaResponseBodyProductCodesMetricMetaNamespaces },
    };
  }

  validate() {
    if(Array.isArray(this.namespaces)) {
      $dara.Model.validateArray(this.namespaces);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBodyProductCodes extends $dara.Model {
  /**
   * @remarks
   * The system event metadata of the Alibaba Cloud service.
   */
  eventMeta?: DescribeProductMetaResponseBodyProductCodesEventMeta;
  /**
   * @remarks
   * The inspection metadata of the Alibaba Cloud service.
   */
  inspectionMeta?: DescribeProductMetaResponseBodyProductCodesInspectionMeta;
  /**
   * @remarks
   * The metric metadata of the Alibaba Cloud service, organized by metric namespace.
   */
  metricMeta?: DescribeProductMetaResponseBodyProductCodesMetricMeta;
  /**
   * @remarks
   * The product code of the Alibaba Cloud service for which metrics, system events, and inspection metadata are aggregated.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  static names(): { [key: string]: string } {
    return {
      eventMeta: 'eventMeta',
      inspectionMeta: 'inspectionMeta',
      metricMeta: 'metricMeta',
      productCode: 'productCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventMeta: DescribeProductMetaResponseBodyProductCodesEventMeta,
      inspectionMeta: DescribeProductMetaResponseBodyProductCodesInspectionMeta,
      metricMeta: DescribeProductMetaResponseBodyProductCodesMetricMeta,
      productCode: 'string',
    };
  }

  validate() {
    if(this.eventMeta && typeof (this.eventMeta as any).validate === 'function') {
      (this.eventMeta as any).validate();
    }
    if(this.inspectionMeta && typeof (this.inspectionMeta as any).validate === 'function') {
      (this.inspectionMeta as any).validate();
    }
    if(this.metricMeta && typeof (this.metricMeta as any).validate === 'function') {
      (this.metricMeta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProductMetaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The actual maximum number of products per page used in this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. If more results are available, you can pass this value as is to the nextToken parameter in the next request. Asterisks in the example indicate masked characters.
   * 
   * @example
   * 0a1b************************************************************************c2d3
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of Alibaba Cloud service metadata on the current page. Each entry aggregates metrics, system events, and inspection metadata by product code.
   */
  productCodes?: DescribeProductMetaResponseBodyProductCodes[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 3A6C9D71-4E20-5A83-8C42-0B792D6EF314
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of Alibaba Cloud services that meet the filter conditions, counted by product.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      productCodes: 'productCodes',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      productCodes: { 'type': 'array', 'itemType': DescribeProductMetaResponseBodyProductCodes },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.productCodes)) {
      $dara.Model.validateArray(this.productCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

