// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RecipeSummary extends $dara.Model {
  /**
   * @remarks
   * 算法标签列表
   * 
   * @example
   * ["grpo"]
   */
  algorithmLabel?: string[];
  /**
   * @remarks
   * 创建者用户 ID，用于审计及 Owner=mine 过滤，不作为权限依据。
   * 
   * @example
   * 123456789
   */
  creator?: string;
  /**
   * @remarks
   * Recipe 描述
   * 
   * @example
   * GRPO training recipe for Qwen2.5-7B-Instruct
   */
  description?: string;
  /**
   * @remarks
   * 创建时间（UTC RFC 3339）
   * 
   * @example
   * 2026-09-08T07:00:00Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * 修改时间（UTC RFC 3339）
   * 
   * @example
   * 2026-09-08T09:30:00Z
   */
  gmtModifyTime?: string;
  /**
   * @remarks
   * 模型默认标记；列表可同时返回当前工作空间默认和公共官方默认。作业解析先使用当前工作空间默认，无匹配项再回退公共官方默认；所有读取仍须通过当前操作空间的 RAM 鉴权，其他空空间记录不因默认标记而公开。
   * 
   * @example
   * false
   */
  isDefaultRecipe?: boolean;
  /**
   * @remarks
   * 所属模型名
   * 
   * @example
   * qwen
   */
  model?: string;
  /**
   * @remarks
   * Recipe 名称
   * 
   * @example
   * qwen-grpo
   */
  name?: string;
  /**
   * @remarks
   * 由 Source 推导（preset→platform，custom→user）。只有 Source=preset、OwnerType=platform 且持久化 WorkspaceId 为空共同满足时才是公共官方预置；OwnerType 或空空间单独出现都不足以公开记录。
   * 
   * @example
   * user
   */
  ownerType?: string;
  /**
   * @remarks
   * Recipe ID（恒返回）
   * 
   * @example
   * recipe-20260908-qwen-grpo
   */
  recipeId?: string;
  /**
   * @remarks
   * Recipe 类型元素列表，取值 train / eval；["train"] 训练、["eval"] 独立评测、["train","eval"] 两者兼具
   * 
   * @example
   * ["train"]
   */
  recipeType?: string[];
  /**
   * @remarks
   * 来源，取值：preset（平台预置）/ custom（用户创建）
   * 
   * @example
   * custom
   */
  source?: string;
  /**
   * @remarks
   * 持久化归属空间：custom 返回实际工作空间，公共官方预置返回空字符串。公共官方预置须同时满足 Source=preset、OwnerType=platform、WorkspaceId 为空；其他空空间记录不会公开。访问官方项时使用当前请求空间的 RAM 权限。
   * 
   * @example
   * ws-20210126170216-mtl37ge7gkvdz
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      algorithmLabel: 'AlgorithmLabel',
      creator: 'Creator',
      description: 'Description',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifyTime: 'GmtModifyTime',
      isDefaultRecipe: 'IsDefaultRecipe',
      model: 'Model',
      name: 'Name',
      ownerType: 'OwnerType',
      recipeId: 'RecipeId',
      recipeType: 'RecipeType',
      source: 'Source',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithmLabel: { 'type': 'array', 'itemType': 'string' },
      creator: 'string',
      description: 'string',
      gmtCreateTime: 'string',
      gmtModifyTime: 'string',
      isDefaultRecipe: 'boolean',
      model: 'string',
      name: 'string',
      ownerType: 'string',
      recipeId: 'string',
      recipeType: { 'type': 'array', 'itemType': 'string' },
      source: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.algorithmLabel)) {
      $dara.Model.validateArray(this.algorithmLabel);
    }
    if(Array.isArray(this.recipeType)) {
      $dara.Model.validateArray(this.recipeType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

