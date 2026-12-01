// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataDisk } from "./DataDisk";
import { DiskInit } from "./DiskInit";
import { InstanceMetadataOptions } from "./InstanceMetadataOptions";
import { InstancePatterns } from "./InstancePatterns";
import { Tag } from "./Tag";
import { KubeletConfig } from "./KubeletConfig";
import { Hugepage } from "./Hugepage";
import { Taint } from "./Taint";


export class DescribeClusterNodePoolDetailResponseBodyAutoMode extends $dara.Model {
  /**
   * @remarks
   * インテリジェント管理が有効かどうかを示します。
   * 
   * @example
   * false
   */
  enable?: boolean;
  static names(): { [key: string]: string } {
    return {
      enable: 'enable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyAutoScalingScalingConfig extends $dara.Model {
  /**
   * @remarks
   * GPU ノードの低使用率しきい値。有効な値: [0,1]。指定されていない場合、グローバルの --scale-down-gpu-utilization-threshold 値が継承されます。
   * 
   * @example
   * 0.3
   */
  gpuUtilizationThreshold?: string;
  /**
   * @remarks
   * このノードプールのスケールダウンを有効にするかどうかを指定します。指定されていない場合、グローバルの --scale-down-enabled 値が継承されます。
   * 
   * @example
   * true
   */
  scaleDownEnabled?: boolean;
  /**
   * @remarks
   * ノードがスケールダウンされるまでに継続的に低使用率である持続時間。10m や 1h などの Go の duration 構文を使用します。指定されていない場合、グローバルの --scale-down-unneeded-time 値が継承されます。
   * 
   * @example
   * 10m
   */
  unneededDuration?: string;
  /**
   * @remarks
   * 標準ノードの低使用率しきい値。有効な値: [0,1]。指定されていない場合、グローバルの --scale-down-utilization-threshold 値が継承されます。
   * 
   * @example
   * 0.5
   */
  utilizationThreshold?: string;
  static names(): { [key: string]: string } {
    return {
      gpuUtilizationThreshold: 'gpu_utilization_threshold',
      scaleDownEnabled: 'scale_down_enabled',
      unneededDuration: 'unneeded_duration',
      utilizationThreshold: 'utilization_threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gpuUtilizationThreshold: 'string',
      scaleDownEnabled: 'boolean',
      unneededDuration: 'string',
      utilizationThreshold: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyAutoScaling extends $dara.Model {
  /**
   * @remarks
   * Elastic IP (EIP) のピーク帯域幅。有効な値: 1～100。単位: Mbit/s。
   * 
   * @example
   * 5
   */
  eipBandwidth?: number;
  /**
   * @remarks
   * EIP の課金方法。有効な値:
   * - `PayByBandwidth`: 帯域幅課金。
   * - `PayByTraffic`: データ転送量課金。
   * 
   * @example
   * PayByBandwidth
   */
  eipInternetChargeType?: string;
  /**
   * @remarks
   * auto scaling を有効にするかどうかを指定します。有効な値:
   * - `true`: ノードプールの auto scaling を有効にします。クラスターの容量計画がアプリケーション Pod のスケジューリング要件を満たせない場合、ACK は設定されたインスタンスの最小値と最大値に基づいてノードリソースを自動的にスケーリングします。Kubernetes 1.24 以降のクラスターでは、ジャストインタイム弾力性がデフォルトで有効になります。Kubernetes 1.24 より前のクラスターでは、auto scaling がデフォルトで有効になります。詳細については、「[ノードの auto scaling](https://help.aliyun.com/document_detail/2746785.html)」を参照してください。
   * - `false`: auto scaling を無効にします。ACK は、設定された期待ノード数に基づいてノードプール内のノード数を調整し、常にノード数を期待値に維持します。
   * このパラメーターが false にセットされている場合、`auto_scaling` 内の他の構成パラメーターは効果を発揮しません。
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * EIP をバインドするかどうかを指定します。有効な値:
   * - `true`: EIP をバインドします。
   * - `false`: EIP をバインドしません。
   * 
   * @example
   * true
   */
  isBondEip?: boolean;
  /**
   * @remarks
   * 既存のインスタンスを除く、ノードプール内のスケーラブルなインスタンスの最大値。
   * 
   * @example
   * 10
   */
  maxInstances?: number;
  /**
   * @remarks
   * 既存のインスタンスを除く、ノードプール内のスケーラブルなインスタンスの最小値。
   * 
   * @example
   * 1
   */
  minInstances?: number;
  /**
   * @remarks
   * ノードプール内でのスケールアウトの優先ポリシー。有効な値: byInstanceType (ノードプールに渡されたインスタンスタイプの注文に基づいてスケールアウトします。ランクが高いほど優先度が高くなります)、byInstanceTypeFamily (ノードプールに渡されたインスタンスファミリーの注文に基づいてスケールアウトします。ランクが高いほど優先度が高くなります)、および none (優先ソートは実行されず、auto scaling コンポーネントがオンデマンドでインスタンスを選択します)。空の値または none は、優先ソートが実行されず、auto scaling コンポーネントがオンデマンドでインスタンスを選択することを示します。
   * 
   * @example
   * byInstanceType
   */
  priorityPolicy?: string;
  /**
   * @remarks
   * ノードプールレベルのスケールダウン構成。この構成は scaling_config_enabled が true にセットされている場合にのみ効果を発揮します。指定されていないサブフィールドは、auto scaling コンポーネントのグローバル構成を継承します。
   */
  scalingConfig?: DescribeClusterNodePoolDetailResponseBodyAutoScalingScalingConfig;
  /**
   * @remarks
   * ノードプールレベルのスケーリング構成を有効にするかどうかを指定します。このパラメーターは scaling_config にのみ適用されます。
   * 
   * @example
   * true
   */
  scalingConfigEnabled?: boolean;
  /**
   * @remarks
   * auto scaling タイプ。auto scaling インスタンスタイプによって分類されます。有効な値:
   * - `cpu`: スタンダードインスタンス。
   * - `gpu`: GPU アクセラレーションインスタンス。
   * - `gpushare`: 共有 GPU インスタンス。
   * - `spot`: スポットインスタンス。
   * 
   * @example
   * cpu
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      eipBandwidth: 'eip_bandwidth',
      eipInternetChargeType: 'eip_internet_charge_type',
      enable: 'enable',
      isBondEip: 'is_bond_eip',
      maxInstances: 'max_instances',
      minInstances: 'min_instances',
      priorityPolicy: 'priority_policy',
      scalingConfig: 'scaling_config',
      scalingConfigEnabled: 'scaling_config_enabled',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eipBandwidth: 'number',
      eipInternetChargeType: 'string',
      enable: 'boolean',
      isBondEip: 'boolean',
      maxInstances: 'number',
      minInstances: 'number',
      priorityPolicy: 'string',
      scalingConfig: DescribeClusterNodePoolDetailResponseBodyAutoScalingScalingConfig,
      scalingConfigEnabled: 'boolean',
      type: 'string',
    };
  }

  validate() {
    if(this.scalingConfig && typeof (this.scalingConfig as any).validate === 'function') {
      (this.scalingConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyEfloNodeGroup extends $dara.Model {
  /**
   * @remarks
   * Lingjun ノードプールで自動追加が有効かどうかを示します。
   */
  autoAttachEnabled?: boolean;
  /**
   * @remarks
   * Lingjun クラスターの ID。
   * 
   * @example
   * i113790071760688002461
   */
  clusterId?: string;
  /**
   * @remarks
   * Lingjun グループの ID。
   * 
   * @example
   * i128147721760688002463
   */
  groupId?: string;
  /**
   * @remarks
   * Lingjun ノードプールで使用される作業 RAM ロール。
   */
  workerRamRoleName?: string;
  static names(): { [key: string]: string } {
    return {
      autoAttachEnabled: 'auto_attach_enabled',
      clusterId: 'cluster_id',
      groupId: 'group_id',
      workerRamRoleName: 'worker_ram_role_name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoAttachEnabled: 'boolean',
      clusterId: 'string',
      groupId: 'string',
      workerRamRoleName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyInterconnectConfig extends $dara.Model {
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジ最適化ノードプールのネットワーク帯域幅 (Mbit/s)。
   * 
   * @example
   * 10
   */
  bandwidth?: number;
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジ最適化ノードプールにアタッチされた Cloud Connect Network (CCN) のインスタンス ID。
   * 
   * @example
   * ccn-qm5i0i0q9yi*******
   */
  ccnId?: string;
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジ最適化ノードプールにバインドされた CCN インスタンスのリージョン。
   * 
   * @example
   * cn-shanghai
   */
  ccnRegionId?: string;
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジ最適化ノードプールにアタッチされた Cloud Enterprise Network (CEN) のインスタンス ID。
   * 
   * @example
   * cen-ey9k9nfhz0f*******
   */
  cenId?: string;
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジ最適化ノードプールのサブスクリプション期間 (月)。
   * 
   * @example
   * 1
   */
  improvedPeriod?: string;
  static names(): { [key: string]: string } {
    return {
      bandwidth: 'bandwidth',
      ccnId: 'ccn_id',
      ccnRegionId: 'ccn_region_id',
      cenId: 'cen_id',
      improvedPeriod: 'improved_period',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidth: 'number',
      ccnId: 'string',
      ccnRegionId: 'string',
      cenId: 'string',
      improvedPeriod: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyKubernetesConfig extends $dara.Model {
  /**
   * @remarks
   * ECS ノードに CloudMonitor をインストールするかどうかを指定します。インストール後、CloudMonitor コンソールで作成された ECS インスタンスのモニタリング情報のビューを確認できます。推奨。有効な値:
   * 
   * - true: ECS ノードに CloudMonitor をインストールします。
   * - false: ECS ノードに CloudMonitor をインストールしません。
   * 
   * @example
   * true
   */
  cmsEnabled?: boolean;
  /**
   * @remarks
   * ノードの CPU 管理ポリシー。クラスターバージョンが 1.12.6 以降の場合、次の 2 つのポリシーがサポートされています。
   * 
   * - static: 静的ポリシー。ノード上の特定のリソース特性を持つ Pod の CPU アフィニティと排他性を強化できます。
   * - none: 既存のデフォルト CPU アフィニティスキームが有効であることを示します。
   * 
   * @example
   * none
   */
  cpuPolicy?: string;
  /**
   * @remarks
   * ノードのタグ。
   */
  labels?: Tag[];
  /**
   * @remarks
   * カスタムノード名。
   * 
   * ノード名は、プレフィックス + ノード IP アドレスの部分文字列 + サフィックスの 3 つの部分で構成されます。
   *  
   * - プレフィックスとサフィックスは、ドット (.) で区切られた 1 つ以上の部分で構成できます。各部分には、小文字、数字、ハイフン (-) を含めることができます。ノード名は、小文字または数字で始まり、小文字または数字で終わる必要があります。
   * - IP アドレスの部分文字列の長さは、ノード IP アドレスの末尾から切り捨てられる桁数を指します。有効な値: 5 ～ 12。
   *  
   * たとえば、ノード IP アドレスが 192.168.0.55 で、指定されたプレフィックスが aliyun.com、IP アドレスの部分文字列の長さが 5、サフィックスが test の場合、ノード名は aliyun.com00055test になります。
   * 
   * @example
   * aliyun.com192.XX.YY.55test
   */
  nodeNameMode?: string;
  /**
   * @remarks
   * ノードプールの事前カスタムデータ。ノードの初期化前に実行されるスクリプトを指します。詳細については、「[インスタンスユーザーデータの生成](https://help.aliyun.com/document_detail/49121.html)」を参照してください。
   * 
   * @example
   * dGhpcyBpcyBhIGV4YW1wbGU
   */
  preUserData?: string;
  /**
   * @remarks
   * コンテナランタイムの名前。ACK は次の 3 つのコンテナランタイムをサポートしています。
   * 
   * - containerd: 推奨。すべてのクラスターバージョンでサポートされています。
   * - Sandboxed-Container.runv: より高い隔離を提供するサンドボックスコンテナ。バージョン 1.31 以前のクラスターでサポートされています。
   * - docker: 保守終了。バージョン 1.22 以前のクラスターでサポートされています。
   * 
   * @example
   * containerd
   */
  runtime?: string;
  /**
   * @remarks
   * コンテナランタイムのバージョン。
   * 
   * @example
   * 1.6.38
   */
  runtimeVersion?: string;
  /**
   * @remarks
   * ノードの Taint 情報。Taint と Toleration は連携して機能し、Pod が不適切なノードにスケジューリングされたりエビクションされたりするのを防ぎます。詳細については、「[Taint と Toleration](https://kubernetes.io/zh/docs/concepts/scheduling-eviction/taint-and-toleration/)」を参照してください。
   */
  taints?: Taint[];
  /**
   * @remarks
   * スケールアウト後にノードがスケジュール不可になるかどうかを指定します。
   * 
   * - true: スケジュール不可。
   * 
   * - false: スケジュール可能。
   * 
   * @example
   * true
   */
  unschedulable?: boolean;
  /**
   * @remarks
   * ノードプールのカスタムデータ。ノードの初期化後に実行されるスクリプトを指します。詳細については、「[インスタンスユーザーデータの生成](https://help.aliyun.com/document_detail/49121.html)」を参照してください。
   * 
   * @example
   * IyEvYmluL3NoCmVjaG8gIkhlbGxvIEFDSyEi
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      cmsEnabled: 'cms_enabled',
      cpuPolicy: 'cpu_policy',
      labels: 'labels',
      nodeNameMode: 'node_name_mode',
      preUserData: 'pre_user_data',
      runtime: 'runtime',
      runtimeVersion: 'runtime_version',
      taints: 'taints',
      unschedulable: 'unschedulable',
      userData: 'user_data',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cmsEnabled: 'boolean',
      cpuPolicy: 'string',
      labels: { 'type': 'array', 'itemType': Tag },
      nodeNameMode: 'string',
      preUserData: 'string',
      runtime: 'string',
      runtimeVersion: 'string',
      taints: { 'type': 'array', 'itemType': Taint },
      unschedulable: 'boolean',
      userData: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(Array.isArray(this.taints)) {
      $dara.Model.validateArray(this.taints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyManagementAutoRepairPolicy extends $dara.Model {
  /**
   * @remarks
   * ノードの修復に手動での承認が必要かどうかを指定します。
   * 
   * @example
   * false
   */
  approvalRequired?: boolean;
  /**
   * @remarks
   * 自動修復ポリシーの ID。
   * 
   * @example
   * r-xxxxxxxxxx
   */
  autoRepairPolicyId?: string;
  /**
   * @remarks
   * ノードプール内に多数の異常なノードが存在する場合に同時に修復できるノードの最大数または割合。
   * 
   * @example
   * 1
   */
  maxParallelRepairingNodes?: string;
  /**
   * @remarks
   * 自動修復のサーキットブレーカーしきい値。失敗したノードの数または割合がこのしきい値を超えると、自動修復プロセスはサーキットブレーカー状態に入り、新しい自動修復アクションの開始を停止します。
   * 
   * @example
   * 10%
   */
  maxUnhealthyNodesThreshold?: string;
  /**
   * @remarks
   * ノードの再起動を許可するかどうかを指定します。このパラメーターは、auto_repair が true に設定されている場合にのみ効果を発揮します。有効な値:
   * 
   * - true: ノードの再起動を許可します。
   * - false: ノードの再起動を許可しません。
   * 
   * @example
   * true
   */
  restartNode?: boolean;
  static names(): { [key: string]: string } {
    return {
      approvalRequired: 'approval_required',
      autoRepairPolicyId: 'auto_repair_policy_id',
      maxParallelRepairingNodes: 'max_parallel_repairing_nodes',
      maxUnhealthyNodesThreshold: 'max_unhealthy_nodes_threshold',
      restartNode: 'restart_node',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalRequired: 'boolean',
      autoRepairPolicyId: 'string',
      maxParallelRepairingNodes: 'string',
      maxUnhealthyNodesThreshold: 'string',
      restartNode: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyManagementAutoUpgradePolicy extends $dara.Model {
  /**
   * @remarks
   * kubelet の自動スペックアップを許可するかどうかを指定します。このパラメーターは、auto_upgrade が true に設定されている場合にのみ効果を発揮します。有効な値:
   * - true: kubelet の自動スペックアップを許可します。
   * - false: kubelet の自動スペックアップを許可しません。
   * 
   * @example
   * true
   */
  autoUpgradeKubelet?: boolean;
  static names(): { [key: string]: string } {
    return {
      autoUpgradeKubelet: 'auto_upgrade_kubelet',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoUpgradeKubelet: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyManagementAutoVulFixPolicy extends $dara.Model {
  /**
   * @remarks
   * 脆弱性修復中に除外するパッケージ。
   * 
   * @example
   * kernel
   */
  excludePackages?: string;
  /**
   * @remarks
   * ノードの再起動を許可するかどうかを指定します。このパラメーターは、auto_vul_fix が true に設定されている場合にのみ効果を発揮します。有効な値:
   * - true: ノードの再起動を許可します。
   * - false: ノードの再起動を許可しません。
   * 
   * @example
   * true
   */
  restartNode?: boolean;
  /**
   * @remarks
   * 自動修復が許可される脆弱性レベル。カンマで区切ります。有効な値:
   * 
   * - asap: 高
   * - later: 中間
   * - nntf: 低
   * 
   * @example
   * asap,nntf
   */
  vulLevel?: string;
  static names(): { [key: string]: string } {
    return {
      excludePackages: 'exclude_packages',
      restartNode: 'restart_node',
      vulLevel: 'vul_level',
    };
  }

  static types(): { [key: string]: any } {
    return {
      excludePackages: 'string',
      restartNode: 'boolean',
      vulLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyManagementUpgradeConfig extends $dara.Model {
  /**
   * @remarks
   * 自動スペックアップを有効にするかどうかを指定します。有効な値:
   * 
   * - true: 自動スペックアップを有効にします。
   * - false: 自動スペックアップを無効にします。
   * 
   * @example
   * true
   */
  autoUpgrade?: boolean;
  /**
   * @remarks
   * 使用不可ノードの最大数。有効な値: 1～1000。
   * 
   * デフォルト値: 1。
   * 
   * @example
   * 1
   */
  maxUnavailable?: number;
  /**
   * @remarks
   * 追加ノードの数。このパラメーターまたは surge_percentage のいずれかを指定する必要があります。
   * 
   * @example
   * 5
   */
  surge?: number;
  /**
   * @remarks
   * 追加ノードの割合。このパラメーターまたは surge のいずれかを指定する必要があります。追加ノードの数は、追加ノードの割合にノードの総数を乗じて計算されます。たとえば、追加ノードの割合が 50% に設定され、ノードの総数が 6 の場合、生成される追加ノードの数は 3 (50% × 6) になります。
   * 
   * @example
   * 50
   */
  surgePercentage?: number;
  static names(): { [key: string]: string } {
    return {
      autoUpgrade: 'auto_upgrade',
      maxUnavailable: 'max_unavailable',
      surge: 'surge',
      surgePercentage: 'surge_percentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoUpgrade: 'boolean',
      maxUnavailable: 'number',
      surge: 'number',
      surgePercentage: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyManagement extends $dara.Model {
  /**
   * @remarks
   * ノードの自動修復のために Elastic Compute Service (ECS) の障害検出を有効にするかどうかを指定します。
   */
  autoFaultDiagnosis?: boolean;
  /**
   * @remarks
   * 自動修復を有効にするかどうかを指定します。このパラメーターは、enable が true に設定されている場合にのみ効果を発揮します。有効な値:
   * 
   * - true: 自動修復を有効にします。
   * - false: 自動修復を無効にします。
   * 
   * @example
   * true
   */
  autoRepair?: boolean;
  /**
   * @remarks
   * ノードの自動修復ポリシー。
   */
  autoRepairPolicy?: DescribeClusterNodePoolDetailResponseBodyManagementAutoRepairPolicy;
  /**
   * @remarks
   * ノードを自動的にスペックアップするかどうかを指定します。このパラメーターは、enable が true に設定されている場合にのみ効果を発揮します。有効な値:
   * - true: 自動スペックアップを有効にします。
   * - false: 自動スペックアップを無効にします。
   * 
   * @example
   * true
   */
  autoUpgrade?: boolean;
  /**
   * @remarks
   * 自動スペックアップポリシー。
   */
  autoUpgradePolicy?: DescribeClusterNodePoolDetailResponseBodyManagementAutoUpgradePolicy;
  /**
   * @remarks
   * Common Vulnerabilities and Exposures (CVE) を自動的に修復するかどうかを指定します。このパラメーターは、enable が true に設定されている場合にのみ効果を発揮します。有効な値:
   * 
   * - true: CVE を自動的に修復します。
   * - false: CVE を自動的に修復しません。
   * 
   * @example
   * true
   */
  autoVulFix?: boolean;
  /**
   * @remarks
   * CVE を自動的に修復するためのポリシー。
   */
  autoVulFixPolicy?: DescribeClusterNodePoolDetailResponseBodyManagementAutoVulFixPolicy;
  /**
   * @remarks
   * ノードローテーションを有効にするかどうかを指定します。この特徴はインテリジェントマネージドノードプールでのみサポートされており、デフォルトで有効になっています。通常のノードプールではサポートされていません。
   */
  driftEnabled?: boolean;
  /**
   * @remarks
   * マネージドノードプールを有効にするかどうかを指定します。有効な値:
   * 
   * - true: マネージドノードプールを有効にします。
   * - false: マネージドノードプールを有効にしません。その他の関連構成は、enable が true に設定されている場合にのみ効果を発揮します。
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * 自動スペックアップの構成。このパラメーターは、enable が true に設定されている場合にのみ効果を発揮します。
   */
  upgradeConfig?: DescribeClusterNodePoolDetailResponseBodyManagementUpgradeConfig;
  static names(): { [key: string]: string } {
    return {
      autoFaultDiagnosis: 'auto_fault_diagnosis',
      autoRepair: 'auto_repair',
      autoRepairPolicy: 'auto_repair_policy',
      autoUpgrade: 'auto_upgrade',
      autoUpgradePolicy: 'auto_upgrade_policy',
      autoVulFix: 'auto_vul_fix',
      autoVulFixPolicy: 'auto_vul_fix_policy',
      driftEnabled: 'drift_enabled',
      enable: 'enable',
      upgradeConfig: 'upgrade_config',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoFaultDiagnosis: 'boolean',
      autoRepair: 'boolean',
      autoRepairPolicy: DescribeClusterNodePoolDetailResponseBodyManagementAutoRepairPolicy,
      autoUpgrade: 'boolean',
      autoUpgradePolicy: DescribeClusterNodePoolDetailResponseBodyManagementAutoUpgradePolicy,
      autoVulFix: 'boolean',
      autoVulFixPolicy: DescribeClusterNodePoolDetailResponseBodyManagementAutoVulFixPolicy,
      driftEnabled: 'boolean',
      enable: 'boolean',
      upgradeConfig: DescribeClusterNodePoolDetailResponseBodyManagementUpgradeConfig,
    };
  }

  validate() {
    if(this.autoRepairPolicy && typeof (this.autoRepairPolicy as any).validate === 'function') {
      (this.autoRepairPolicy as any).validate();
    }
    if(this.autoUpgradePolicy && typeof (this.autoUpgradePolicy as any).validate === 'function') {
      (this.autoUpgradePolicy as any).validate();
    }
    if(this.autoVulFixPolicy && typeof (this.autoVulFixPolicy as any).validate === 'function') {
      (this.autoVulFixPolicy as any).validate();
    }
    if(this.upgradeConfig && typeof (this.upgradeConfig as any).validate === 'function') {
      (this.upgradeConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyNodeComponentsConfigEnvs extends $dara.Model {
  /**
   * @remarks
   * 環境変数の名前。
   * 
   * @example
   * LOG_LEVEL
   */
  name?: string;
  /**
   * @remarks
   * 環境変数の値。
   * 
   * @example
   * info
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyNodeComponentsConfig extends $dara.Model {
  /**
   * @remarks
   * ノードコンポーネントのカスタム構成。
   * 
   * @example
   * {"cpuManagerPolicy":"static"}
   */
  customConfig?: { [key: string]: any };
  /**
   * @remarks
   * ノードコンポーネントの環境変数。
   */
  envs?: DescribeClusterNodePoolDetailResponseBodyNodeComponentsConfigEnvs[];
  static names(): { [key: string]: string } {
    return {
      customConfig: 'custom_config',
      envs: 'envs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customConfig: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      envs: { 'type': 'array', 'itemType': DescribeClusterNodePoolDetailResponseBodyNodeComponentsConfigEnvs },
    };
  }

  validate() {
    if(this.customConfig) {
      $dara.Model.validateMap(this.customConfig);
    }
    if(Array.isArray(this.envs)) {
      $dara.Model.validateArray(this.envs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyNodeComponents extends $dara.Model {
  /**
   * @remarks
   * ノードコンポーネントの構成。
   */
  config?: DescribeClusterNodePoolDetailResponseBodyNodeComponentsConfig;
  /**
   * @remarks
   * ノードコンポーネントのカスタム構成のバージョン番号。
   * 
   * @example
   * 1
   */
  configRevision?: string;
  /**
   * @remarks
   * ノードコンポーネントの名前。
   * 
   * @example
   * kubelet
   */
  name?: string;
  /**
   * @remarks
   * ノードコンポーネントのバージョン。
   * 
   * @example
   * 1.33.3-aliyun.1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      configRevision: 'config_revision',
      name: 'name',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: DescribeClusterNodePoolDetailResponseBodyNodeComponentsConfig,
      configRevision: 'string',
      name: 'string',
      version: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyNodeConfigNodeOsConfig extends $dara.Model {
  /**
   * @remarks
   * Hugepage 構成。
   */
  hugepage?: Hugepage;
  /**
   * @remarks
   * sysctl カーネルパラメーター設定。
   */
  sysctl?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      hugepage: 'hugepage',
      sysctl: 'sysctl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hugepage: Hugepage,
      sysctl: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.hugepage && typeof (this.hugepage as any).validate === 'function') {
      (this.hugepage as any).validate();
    }
    if(this.sysctl) {
      $dara.Model.validateMap(this.sysctl);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyNodeConfig extends $dara.Model {
  /**
   * @remarks
   * Kubelet のパラメータ設定。
   */
  kubeletConfiguration?: KubeletConfig;
  /**
   * @remarks
   * ノードのオペレーティングシステム構成。
   */
  nodeOsConfig?: DescribeClusterNodePoolDetailResponseBodyNodeConfigNodeOsConfig;
  static names(): { [key: string]: string } {
    return {
      kubeletConfiguration: 'kubelet_configuration',
      nodeOsConfig: 'node_os_config',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kubeletConfiguration: KubeletConfig,
      nodeOsConfig: DescribeClusterNodePoolDetailResponseBodyNodeConfigNodeOsConfig,
    };
  }

  validate() {
    if(this.kubeletConfiguration && typeof (this.kubeletConfiguration as any).validate === 'function') {
      (this.kubeletConfiguration as any).validate();
    }
    if(this.nodeOsConfig && typeof (this.nodeOsConfig as any).validate === 'function') {
      (this.nodeOsConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyNodepoolInfo extends $dara.Model {
  /**
   * @remarks
   * ノードプールが作成された時間。
   * 
   * @example
   * 2025-04-10T14:25:37.285530433+08:00
   */
  created?: string;
  /**
   * @remarks
   * ノードプールがデフォルトノードプールであるかどうかを示します。通常、クラスターにはデフォルトノードプールが 1 つだけ存在します。有効な値:
   * - `true`: ノードプールはデフォルトノードプールです。
   * - `false`: ノードプールはデフォルトノードプールではありません。
   * 
   * @example
   * true
   */
  isDefault?: boolean;
  /**
   * @remarks
   * ノードプールの名前。
   * 
   * @example
   * default-nodepool
   */
  name?: string;
  /**
   * @remarks
   * ノードプールの ID。
   * 
   * @example
   * np615c0e0966124216a0412e10afe0****
   */
  nodepoolId?: string;
  /**
   * @remarks
   * リージョン ID。
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * リソースグループの ID。
   * 
   * @example
   * rg-acfmyvw3wjmb****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * ノードプールのタイプ。有効な値:
   * - `ess`: 標準ノードプール。マネージドおよび弾力的スケーリングの特徴が含まれます。
   * - `edge`: エッジノードプール。
   * - `lingjun`: Lingjun ノードプール。
   * 
   * @example
   * ess
   */
  type?: string;
  /**
   * @remarks
   * ノードプールが更新された時間。
   * 
   * @example
   * 2025-04-15T15:39:45.41+08:00
   */
  updated?: string;
  static names(): { [key: string]: string } {
    return {
      created: 'created',
      isDefault: 'is_default',
      name: 'name',
      nodepoolId: 'nodepool_id',
      regionId: 'region_id',
      resourceGroupId: 'resource_group_id',
      type: 'type',
      updated: 'updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      created: 'string',
      isDefault: 'boolean',
      name: 'string',
      nodepoolId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      type: 'string',
      updated: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyScalingGroupCpuOptions extends $dara.Model {
  /**
   * @remarks
   * 入れ子になった仮想化を有効にするかどうかを指定します。有効な値:
   * - disabled: 入れ子になった仮想化を無効にします。
   * - enabled: 入れ子になった仮想化を有効にします。
   * 
   * @example
   * enabled
   */
  nestedVirtualization?: string;
  static names(): { [key: string]: string } {
    return {
      nestedVirtualization: 'nested_virtualization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nestedVirtualization: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyScalingGroupPrivatePoolOptions extends $dara.Model {
  /**
   * @remarks
   * ノードプールの非公開プールの ID。
   * 
   * @example
   * eap-bp67acfmxazb4****
   */
  id?: string;
  /**
   * @remarks
   * ノードプールの非公開プールのタイプ。このパラメーターは、インスタンス起動時の非公開プール容量の一致条件を指定します。エラスティシティ保証または容量予約が効果を発揮すると、インスタンスを起動するための非公開プールが生成されます。有効な値:
   * - Open: オープンモード。システムは自動的にオープンの非公開プールの容量に一致させます。条件を満たす非公開プール容量がない場合、システムはパブリックプールリソースを使用してインスタンスを起動します。このモードでは、PrivatePoolOptions.Id パラメーターを指定する必要はありません。
   * - Target: 指定モード。システムは指定された非公開プールの容量を使用してインスタンスを起動します。指定された非公開プール容量が利用できない場合、インスタンスの起動は失敗します。このモードでは、非公開プール ID を指定する必要があるため、PrivatePoolOptions.Id パラメーターが必須です。
   * - None: 非公開プールなし。システムは非公開プール容量を使用してインスタンスを起動しません。
   * 
   * @example
   * Open
   */
  matchCriteria?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      matchCriteria: 'match_criteria',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      matchCriteria: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyScalingGroupResourcePoolOptions extends $dara.Model {
  /**
   * @remarks
   * 非公開プール ID のリスト。
   */
  privatePoolIds?: string[];
  /**
   * @remarks
   * インスタンス作成時に使用されるリソースプール戦略。有効な値:
   * - PrivatePoolFirst: 非公開プールが優先されます。
   * - PrivatePoolOnly: 非公開プールのみが使用されます。
   * - None: リソースプール戦略は使用されません。
   * 
   * @example
   * PrivatePoolFirst
   */
  strategy?: string;
  static names(): { [key: string]: string } {
    return {
      privatePoolIds: 'private_pool_ids',
      strategy: 'strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      privatePoolIds: { 'type': 'array', 'itemType': 'string' },
      strategy: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.privatePoolIds)) {
      $dara.Model.validateArray(this.privatePoolIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyScalingGroupSpotPriceLimit extends $dara.Model {
  /**
   * @remarks
   * スポットインスタンスのインスタンスタイプ。
   * 
   * @example
   * ecs.c6.large
   */
  instanceType?: string;
  /**
   * @remarks
   * インスタンスあたりの市場価格。
   * 
   * <props="china">単位: CNY/時間。
   * 
   * 
   * 
   * 
   * <props="intl">単位: USD/時間。
   * 
   * @example
   * 0.39
   */
  priceLimit?: string;
  static names(): { [key: string]: string } {
    return {
      instanceType: 'instance_type',
      priceLimit: 'price_limit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceType: 'string',
      priceLimit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyScalingGroup extends $dara.Model {
  /**
   * @remarks
   * ノードの自動更新を有効にするかどうかを指定します。このパラメーターは、instance_charge_type が PrePaid に設定されている場合にのみ効果を発揮します。有効な値:
   * 
   * - true: 自動更新を有効にします。
   * - false: 自動更新を無効にします。
   * 
   * @example
   * false
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * 自動更新期間。有効な値:
   * - PeriodUnit が Week に設定されている場合、有効な値は 1、2、3 です。
   * - PeriodUnit が Month に設定されている場合、有効な値は 1、2、3、6、12、24、36、48、60 です。
   * 
   * @example
   * 1
   */
  autoRenewPeriod?: number;
  /**
   * @remarks
   * **[非推奨]** 代わりに security_hardening_os パラメーターを使用してください。
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  cisEnabled?: boolean;
  /**
   * @remarks
   * multi_az_policy が COST_OPTIMIZED にセットされている場合に、価格または在庫の制約により十分なスポットインスタンスを作成できない場合、必須の ECS インスタンス数を満たすために従量課金インスタンスを自動的に作成するかどうかを指定します。有効な値:
   * - true: 必須の ECS インスタンス数を満たすために、システムが従量課金インスタンスを自動的に作成することを許可します。
   * - false: 必須の ECS インスタンス数を満たすために、システムが従量課金インスタンスを自動的に作成することを許可しません。
   * 
   * @example
   * true
   */
  compensateWithOnDemand?: boolean;
  /**
   * @remarks
   * CPU 関連の構成オプション。
   */
  cpuOptions?: DescribeClusterNodePoolDetailResponseBodyScalingGroupCpuOptions;
  /**
   * @remarks
   * ノードのデータディスクのカテゴリやサイズなどの構成の組み合わせ。
   */
  dataDisks?: DataDisk[];
  /**
   * @remarks
   * デプロイメントセットの ID。
   * 
   * @example
   * ds-bp1d19mmbsv3jf6xxxxx
   */
  deploymentsetId?: string;
  /**
   * @remarks
   * ノードプール内の予想ノード数。
   * 
   * @example
   * 2
   */
  desiredSize?: number;
  /**
   * @remarks
   * ブロックデバイスの初期化構成。
   */
  diskInit?: DiskInit[];
  /**
   * @remarks
   * 高密度クラウドディスクモードを有効にするかどうかを指定します。このモードは、ノードプールが特定のインスタンスタイプを使用している場合にのみサポートされます。このモードを有効にすると、システムディスクとデータディスクの合計数は、インスタンスタイプでサポートされる高密度クラウドディスクの最大値を超えません。
   * 
   * @example
   * false
   */
  enableHighDensityMode?: boolean;
  /**
   * @remarks
   * カスタムイメージの ID。
   * 
   * @example
   * aliyun_3_x64_20G_alibase_20241218.vhd
   */
  imageId?: string;
  /**
   * @remarks
   * オペレーティングシステムイメージのタイプ。このフィールドを使用してノードのオペレーティングシステムを指定することを推奨します。有効な値:
   * 
   * - AliyunLinux: Alinux2 イメージ
   * - AliyunLinuxSecurity: Alinux2 UEFI イメージ
   * - AliyunLinux3: Alinux3 イメージ
   * - AliyunLinux3Arm64: Alinux3 ARM イメージ
   * - AliyunLinux3Security: Alinux3 UEFI イメージ
   * - CentOS: CentOS イメージ
   * - Windows: Windows イメージ
   * - WindowsCore: Windows Core イメージ
   * - ContainerOS: コンテナ最適化イメージ
   * - AliyunLinux3ContainerOptimized: Alinux3 コンテナ最適化イメージ
   * 
   * @example
   * AliyunLinux3
   */
  imageType?: string;
  /**
   * @remarks
   * ノードプール内のノードの課金方法。有効な値:
   * 
   * - PrePaid: サブスクリプション
   * - PostPaid: 従量課金
   * 
   * @example
   * PostPaid
   */
  instanceChargeType?: string;
  /**
   * @remarks
   * Elastic Compute Service (ECS) インスタンスのメタデータアクセス構成。
   */
  instanceMetadataOptions?: InstanceMetadataOptions;
  /**
   * @remarks
   * インスタンスプロパティの構成。
   */
  instancePatterns?: InstancePatterns[];
  /**
   * @remarks
   * ノードのインスタンスタイプのリスト。
   */
  instanceTypes?: string[];
  /**
   * @remarks
   * ノードのパブリック IP アドレスの課金方法。有効な値:
   * - PayByBandwidth: 帯域幅課金。
   * - PayByTraffic: データ転送量課金。
   * 
   * @example
   * PayByBandwidth
   */
  internetChargeType?: string;
  /**
   * @remarks
   * パブリック IP アドレスのアウトバウンド帯域幅の最大値。単位: Mbit/s。有効な値: 1 ~ 100。
   * 
   * @example
   * 10
   */
  internetMaxBandwidthOut?: number;
  /**
   * @remarks
   * キーペアの名前。このパラメーターまたは login_password のいずれかを指定する必要があります。ノードプールがマネージドノードプールである場合、key_pair のみがサポートされます。
   * 
   * @example
   * pro-nodepool
   */
  keyPair?: string;
  /**
   * @remarks
   * 作成された ECS インスタンスに非ルートユーザーとしてログインするかどうかを指定します。有効な値:
   * - true: 非ルートユーザー (ecs-user) としてログインします。
   * - false: ルートユーザーとしてログインします。
   * 
   * @example
   * true
   */
  loginAsNonRoot?: boolean;
  /**
   * @remarks
   * SSH ログインパスワード。このパラメーターまたは key_pair のいずれかを指定する必要があります。パスワードは 8 ~ 30 文字の長さで、大文字、小文字、数字、特殊文字のうち少なくとも 3 種類を含む必要があります。セキュリティ上の理由から、クエリ結果ではパスワードを暗号化します。
   * 
   * @example
   * ********
   */
  loginPassword?: string;
  /**
   * @remarks
   * マルチゾーンスケーリンググループ内の ECS インスタンスのスケーリングポリシー。有効な値:
   * 
   * - PRIORITY: 指定した vSwitch (VSwitchIds.N) に基づいて ECS インスタンスをスケーリングします。最も優先度の高い vSwitch が存在するアクティブなゾーンで ECS インスタンスを作成できない場合、システムは自動的に次に優先度の高い vSwitch を使用して ECS インスタンスを作成します。
   * 
   * - COST_OPTIMIZED: vCPU の単位価格の昇順で ECS インスタンスを作成します。スケーリング設定で複数のインスタンスタイプが指定されており、課金方法にスポットインスタンスが含まれている場合、システムは優先的にスポットインスタンスを作成します。CompensateWithOnDemand パラメーターを使用して、在庫不足によりスポットインスタンスを作成できない場合に、従量課金インスタンスを自動的に作成するかどうかを指定できます。
   * 
   *   > COST_OPTIMIZED は、スケーリング設定で複数のインスタンスタイプが指定されているか、スポットインスタンスが使用されている場合にのみ効果を発揮します。
   * 
   * - BALANCE: システムは、スケーリンググループで指定されたゾーン全体に ECS インスタンスを均等に割り当てるよう構成されます。在庫不足によりインスタンスがゾーン間に不均等に分散されている場合は、RebalanceInstances 操作を呼び出してリソースのバランスを調整できます。詳細については、「[RebalanceInstances](https://help.aliyun.com/document_detail/71516.html)」を参照してください。
   * 
   * デフォルト値: PRIORITY。
   * 
   * @example
   * BALANCE
   */
  multiAzPolicy?: string;
  /**
   * @remarks
   * スケーリンググループで必須の従量課金インスタンスの最小値。有効な値: 0 ~ 1000。従量課金インスタンスの数がこの値未満の場合、システムは優先的に従量課金インスタンスを作成します。
   * 
   * @example
   * 0
   */
  onDemandBaseCapacity?: number;
  /**
   * @remarks
   * スケーリンググループが従量課金インスタンスの最小値 (on_demand_base_capacity) を満たした後の超過インスタンスにおける従量課金インスタンスの割合。有効な値: 0 ~ 100。
   * 
   * @example
   * 20
   */
  onDemandPercentageAboveBaseCapacity?: number;
  /**
   * @remarks
   * ノードのサブスクリプション期間。このパラメーターは必須であり、instance_charge_type が PrePaid に設定されている場合にのみ効果を発揮します。有効な値:
   * 
   * - period_unit が Week に設定されている場合、有効な値は 1、2、3、4 です。
   * - period_unit が Month に設定されている場合、有効な値は 1、2、3、4、5、6、7、8、9、12、24、36、48、60 です。
   * 
   * @example
   * 0
   */
  period?: number;
  /**
   * @remarks
   * ノードの課金エポック。instance_charge_type が PrePaid に設定されている場合は、エポックを指定する必要があります。有効な値:
   * 
   * - Month: 月。
   * - Week: 計算ユニット (CU) としての週。
   * 
   * @example
   * Month
   */
  periodUnit?: string;
  /**
   * @remarks
   * オペレーティングシステムのディストリビューション。有効な値:
   * - CentOS
   * - AliyunLinux
   * - Windows
   * - WindowsCore
   * 
   * @example
   * AliyunLinux
   */
  platform?: string;
  /**
   * @remarks
   * ノードプールの非公開プール構成。
   */
  privatePoolOptions?: DescribeClusterNodePoolDetailResponseBodyScalingGroupPrivatePoolOptions;
  /**
   * @remarks
   * **[非推奨]** 代わりに RAM ロール名 (ram_role_name) を使用します。
   * 
   * @example
   * KubernetesWorkerRole-021dc54f-929b-437a-8ae0-34c24d3e****
   */
  ramPolicy?: string;
  /**
   * @remarks
   * ワーカー RAM ロールの名前。
   * 
   * @example
   * KubernetesWorkerRole-4a4fa089-80c1-48a5-b3c6-9349311f****
   */
  ramRoleName?: string;
  /**
   * @remarks
   * ApsaraDB RDS インスタンスを指定すると、クラスター内の ECS インスタンスが自動的に ApsaraDB RDS インスタンスのホワイトリストに追加されます。
   */
  rdsInstances?: string[];
  /**
   * @remarks
   * インスタンス作成時に使用されるリソースプールおよびリソースプールポリシー。
   */
  resourcePoolOptions?: DescribeClusterNodePoolDetailResponseBodyScalingGroupResourcePoolOptions;
  /**
   * @remarks
   * スケーリンググループの ID。
   * 
   * @example
   * asg-2zeieod8giqmov7z****
   */
  scalingGroupId?: string;
  /**
   * @remarks
   * スケーリンググループのスケーリングモード。有効な値:
   * - release: 標準モード。スケーリンググループは、リクエストされたリソースに基づいて ECS インスタンスを作成およびリリースすることでインスタンスをスケーリングします。
   * - recycle: 高速モード。スケーリンググループは、ECS インスタンスの作成、停止、起動を行うことでインスタンスをスケーリングし、後続のスケーリング操作を高速化します。インスタンスが停止されている場合、コンピューティングリソースに対しては課金されませんが、ローカルディスクを持つインスタンスを除き、ストレージリソースに対しては引き続き課金されます。
   * 
   * @example
   * release
   */
  scalingPolicy?: string;
  /**
   * @remarks
   * ノードプールのセキュリティグループ ID。ノードプールが複数のセキュリティグループに関連付けられている場合、この値は security_group_ids の最初の ID です。
   * 
   * @example
   * sg-2ze60ockeekspl3d****
   */
  securityGroupId?: string;
  /**
   * @remarks
   * ノードプールのセキュリティグループ ID のリスト。
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * Alibaba Cloud OS セキュリティ強化を有効にするかどうかを指定します。有効な値:
   * - true: Alibaba Cloud OS セキュリティ強化を有効にします。
   * - false: Alibaba Cloud OS セキュリティ強化を無効にします。
   * デフォルト値: false。
   * 
   * @example
   * false
   */
  securityHardeningOs?: boolean;
  /**
   * @remarks
   * MLPS 2.0 セキュリティ強化を有効にするかどうかを指定します。この特徴は、システムイメージが Alibaba Cloud Linux 2 または Alibaba Cloud Linux 3 の場合にのみノードに対して有効にできます。Alibaba Cloud は、MLPS 2.0 Level 3 エディションの Alibaba Cloud Linux 2 および Alibaba Cloud Linux 3 イメージに対して、等級保護コンプライアンスベースラインチェック標準およびスキャンプログラムを提供しています。
   * 
   * @example
   * false
   */
  socEnabled?: boolean;
  /**
   * @remarks
   * 使用可能なインスタンスタイプの数。スケーリンググループは、最も費用対効果の高いインスタンスタイプに基づいてスポットインスタンスを均等に作成します。有効な値: 1 ~ 10。
   * 
   * @example
   * 5
   */
  spotInstancePools?: number;
  /**
   * @remarks
   * スポットインスタンスの補充を有効にするかどうかを指定します。この特徴を有効にすると、スポットインスタンスが回収されるというシステムメッセージをスケーリンググループが受信した際に、回収されるスポットインスタンスを置き換える新しいインスタンスの作成を試みます。有効な値:
   * - true: スポットインスタンスの補充を有効にします。
   * - false: スポットインスタンスの補充を無効にします。
   * 
   * @example
   * false
   */
  spotInstanceRemedy?: boolean;
  /**
   * @remarks
   * スポットインスタンスの市場価格範囲の構成。
   */
  spotPriceLimit?: DescribeClusterNodePoolDetailResponseBodyScalingGroupSpotPriceLimit[];
  /**
   * @remarks
   * スポットインスタンスの入札戦略。有効な値:
   * - NoSpot: 非スポットインスタンス
   * - SpotWithPriceLimit: スポットインスタンスの最大値価格を設定します
   * - SpotAsPriceGo: 実際の市場価格に従うシステムの自動入札戦略を使用します
   * 
   * 詳細については、「[スポットインスタンス](https://help.aliyun.com/document_detail/157759.html)」を参照してください。
   * 
   * @example
   * NoSpot
   */
  spotStrategy?: string;
  /**
   * @remarks
   * システムディスクのバースト機能を有効にするかどうかを指定します。有効な値:
   * - true: バースト機能を有効にします。この特徴を有効にすると、ワークロードでデータの読み取りおよび書き込みリクエストが急増した場合、クラウドディスクはワークロードが安定するまで、実際のワークロード条件に基づいて一時的にパフォーマンスを向上させます。
   * - false: バースト機能を無効にします。
   * このパラメーターは、system_disk_category が cloud_auto にセットされている場合にのみサポートされます。詳細については、「[ESSD AutoPL ディスク](https://help.aliyun.com/document_detail/368372.html)」を参照してください。
   * 
   * @example
   * true
   */
  systemDiskBurstingEnabled?: boolean;
  /**
   * @remarks
   * システムディスクのカテゴリ。優先度の高いディスクカテゴリが利用できない場合、システムは自動的に優先度リスト内の次のディスクカテゴリを使用してシステムディスクを作成します。
   */
  systemDiskCategories?: string[];
  /**
   * @remarks
   * ノードのシステムディスクカテゴリ。有効な値:
   * - cloud_efficiency: Ultra ディスク。
   * - cloud_ssd: 標準 SSD。
   * - cloud_essd: ESSD。
   * - cloud_auto: ESSD AutoPL。
   * - cloud_essd_entry: ESSD Entry。
   * 
   * @example
   * cloud_efficiency
   */
  systemDiskCategory?: string;
  /**
   * @remarks
   * システムディスクに使用される暗号化アルゴリズム。有効な値: aes-256。
   * 
   * @example
   * aes-256
   */
  systemDiskEncryptAlgorithm?: string;
  /**
   * @remarks
   * システムディスクを暗号化するかどうかを指定します。有効な値:
   * - true: システムディスクを暗号化します。
   * - false: システムディスクを暗号化しません。
   * 
   * @example
   * false
   */
  systemDiskEncrypted?: boolean;
  /**
   * @remarks
   * システムディスクに使用されるキー管理サービス (KMS) キーの ID。
   * 
   * @example
   * 0e478b7a-4262-4802-b8cb-00d3fb40****
   */
  systemDiskKmsKeyId?: string;
  /**
   * @remarks
   * システムディスクのパフォーマンスレベル。このパラメーターは ESSD に対してのみ効果を発揮します。パフォーマンスレベルはディスクサイズに関連しています。詳細については、「[ESSD](https://help.aliyun.com/document_detail/122389.html)」を参照してください。有効な値:
   * - PL0: 中間の同時 I/O パフォーマンスと、比較的安定した読み取り/書き込み待機時間。
   * - PL1: 中間の同時 I/O パフォーマンスと、比較的安定した読み取り/書き込み待機時間。
   * - PL2: 高い同時 I/O パフォーマンスと、安定した読み取り/書き込み待機時間。
   * - PL3: 非常に高い同時 I/O パフォーマンスと、非常に安定した読み取り/書き込み待機時間。
   * 
   * @example
   * PL1
   */
  systemDiskPerformanceLevel?: string;
  /**
   * @remarks
   * システムディスクのプロビジョニング済み読み取りおよび書き込み IOPS。有効な値: 0 ~ min(50,000, 1000 × Capacity - Baseline performance)。Baseline performance = min(1,800 + 50 × Capacity, 50,000)。このパラメーターは、system_disk_category が cloud_auto にセットされている場合にのみサポートされます。詳細については、「[ESSD AutoPL ディスク](https://help.aliyun.com/document_detail/368372.html)」を参照してください。
   * 
   * @example
   * 1000
   */
  systemDiskProvisionedIops?: number;
  /**
   * @remarks
   * システムディスクのサイズ。単位: GiB。有効な値: 20 ~ 2048。
   * 
   * @example
   * 120
   */
  systemDiskSize?: number;
  /**
   * @remarks
   * システムクラウドディスクのスナップショットポリシー。
   * 
   * @example
   * sp-bp11g8z59rawcud9****
   */
  systemDiskSnapshotPolicyId?: string;
  /**
   * @remarks
   * ECS インスタンスのタグ。
   */
  tags?: Tag[];
  /**
   * @remarks
   * vSwitch ID のリスト。
   */
  vswitchIds?: string[];
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'auto_renew',
      autoRenewPeriod: 'auto_renew_period',
      cisEnabled: 'cis_enabled',
      compensateWithOnDemand: 'compensate_with_on_demand',
      cpuOptions: 'cpu_options',
      dataDisks: 'data_disks',
      deploymentsetId: 'deploymentset_id',
      desiredSize: 'desired_size',
      diskInit: 'disk_init',
      enableHighDensityMode: 'enable_high_density_mode',
      imageId: 'image_id',
      imageType: 'image_type',
      instanceChargeType: 'instance_charge_type',
      instanceMetadataOptions: 'instance_metadata_options',
      instancePatterns: 'instance_patterns',
      instanceTypes: 'instance_types',
      internetChargeType: 'internet_charge_type',
      internetMaxBandwidthOut: 'internet_max_bandwidth_out',
      keyPair: 'key_pair',
      loginAsNonRoot: 'login_as_non_root',
      loginPassword: 'login_password',
      multiAzPolicy: 'multi_az_policy',
      onDemandBaseCapacity: 'on_demand_base_capacity',
      onDemandPercentageAboveBaseCapacity: 'on_demand_percentage_above_base_capacity',
      period: 'period',
      periodUnit: 'period_unit',
      platform: 'platform',
      privatePoolOptions: 'private_pool_options',
      ramPolicy: 'ram_policy',
      ramRoleName: 'ram_role_name',
      rdsInstances: 'rds_instances',
      resourcePoolOptions: 'resource_pool_options',
      scalingGroupId: 'scaling_group_id',
      scalingPolicy: 'scaling_policy',
      securityGroupId: 'security_group_id',
      securityGroupIds: 'security_group_ids',
      securityHardeningOs: 'security_hardening_os',
      socEnabled: 'soc_enabled',
      spotInstancePools: 'spot_instance_pools',
      spotInstanceRemedy: 'spot_instance_remedy',
      spotPriceLimit: 'spot_price_limit',
      spotStrategy: 'spot_strategy',
      systemDiskBurstingEnabled: 'system_disk_bursting_enabled',
      systemDiskCategories: 'system_disk_categories',
      systemDiskCategory: 'system_disk_category',
      systemDiskEncryptAlgorithm: 'system_disk_encrypt_algorithm',
      systemDiskEncrypted: 'system_disk_encrypted',
      systemDiskKmsKeyId: 'system_disk_kms_key_id',
      systemDiskPerformanceLevel: 'system_disk_performance_level',
      systemDiskProvisionedIops: 'system_disk_provisioned_iops',
      systemDiskSize: 'system_disk_size',
      systemDiskSnapshotPolicyId: 'system_disk_snapshot_policy_id',
      tags: 'tags',
      vswitchIds: 'vswitch_ids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'boolean',
      autoRenewPeriod: 'number',
      cisEnabled: 'boolean',
      compensateWithOnDemand: 'boolean',
      cpuOptions: DescribeClusterNodePoolDetailResponseBodyScalingGroupCpuOptions,
      dataDisks: { 'type': 'array', 'itemType': DataDisk },
      deploymentsetId: 'string',
      desiredSize: 'number',
      diskInit: { 'type': 'array', 'itemType': DiskInit },
      enableHighDensityMode: 'boolean',
      imageId: 'string',
      imageType: 'string',
      instanceChargeType: 'string',
      instanceMetadataOptions: InstanceMetadataOptions,
      instancePatterns: { 'type': 'array', 'itemType': InstancePatterns },
      instanceTypes: { 'type': 'array', 'itemType': 'string' },
      internetChargeType: 'string',
      internetMaxBandwidthOut: 'number',
      keyPair: 'string',
      loginAsNonRoot: 'boolean',
      loginPassword: 'string',
      multiAzPolicy: 'string',
      onDemandBaseCapacity: 'number',
      onDemandPercentageAboveBaseCapacity: 'number',
      period: 'number',
      periodUnit: 'string',
      platform: 'string',
      privatePoolOptions: DescribeClusterNodePoolDetailResponseBodyScalingGroupPrivatePoolOptions,
      ramPolicy: 'string',
      ramRoleName: 'string',
      rdsInstances: { 'type': 'array', 'itemType': 'string' },
      resourcePoolOptions: DescribeClusterNodePoolDetailResponseBodyScalingGroupResourcePoolOptions,
      scalingGroupId: 'string',
      scalingPolicy: 'string',
      securityGroupId: 'string',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      securityHardeningOs: 'boolean',
      socEnabled: 'boolean',
      spotInstancePools: 'number',
      spotInstanceRemedy: 'boolean',
      spotPriceLimit: { 'type': 'array', 'itemType': DescribeClusterNodePoolDetailResponseBodyScalingGroupSpotPriceLimit },
      spotStrategy: 'string',
      systemDiskBurstingEnabled: 'boolean',
      systemDiskCategories: { 'type': 'array', 'itemType': 'string' },
      systemDiskCategory: 'string',
      systemDiskEncryptAlgorithm: 'string',
      systemDiskEncrypted: 'boolean',
      systemDiskKmsKeyId: 'string',
      systemDiskPerformanceLevel: 'string',
      systemDiskProvisionedIops: 'number',
      systemDiskSize: 'number',
      systemDiskSnapshotPolicyId: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
      vswitchIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.cpuOptions && typeof (this.cpuOptions as any).validate === 'function') {
      (this.cpuOptions as any).validate();
    }
    if(Array.isArray(this.dataDisks)) {
      $dara.Model.validateArray(this.dataDisks);
    }
    if(Array.isArray(this.diskInit)) {
      $dara.Model.validateArray(this.diskInit);
    }
    if(this.instanceMetadataOptions && typeof (this.instanceMetadataOptions as any).validate === 'function') {
      (this.instanceMetadataOptions as any).validate();
    }
    if(Array.isArray(this.instancePatterns)) {
      $dara.Model.validateArray(this.instancePatterns);
    }
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    if(this.privatePoolOptions && typeof (this.privatePoolOptions as any).validate === 'function') {
      (this.privatePoolOptions as any).validate();
    }
    if(Array.isArray(this.rdsInstances)) {
      $dara.Model.validateArray(this.rdsInstances);
    }
    if(this.resourcePoolOptions && typeof (this.resourcePoolOptions as any).validate === 'function') {
      (this.resourcePoolOptions as any).validate();
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    if(Array.isArray(this.spotPriceLimit)) {
      $dara.Model.validateArray(this.spotPriceLimit);
    }
    if(Array.isArray(this.systemDiskCategories)) {
      $dara.Model.validateArray(this.systemDiskCategories);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.vswitchIds)) {
      $dara.Model.validateArray(this.vswitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyStatusConditions extends $dara.Model {
  /**
   * @remarks
   * 最後のステータストランジションの時間。ISO 8601 フォーマットで、タイムゾーン情報を含みます。
   * 
   * @example
   * 20**-**-30T10:39:00+08:00
   */
  lastTransitionTime?: string;
  /**
   * @remarks
   * 条件の詳細情報。
   * 
   * @example
   * AutoUpgradeDisabled
   */
  message?: string;
  /**
   * @remarks
   * 条件の理由。
   * 
   * @example
   * UpgradeDisabled
   */
  reason?: string;
  /**
   * @remarks
   * 条件のステータス。
   * 
   * @example
   * True
   */
  status?: string;
  /**
   * @remarks
   * 条件のタイプ。
   * 
   * @example
   * ImageUpgradeReady
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      lastTransitionTime: 'last_transition_time',
      message: 'message',
      reason: 'reason',
      status: 'status',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lastTransitionTime: 'string',
      message: 'string',
      reason: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyStatus extends $dara.Model {
  /**
   * @remarks
   * ノードプールの現在の条件。ノードプールのさまざまな次元におけるステータス情報を表します。
   */
  conditions?: DescribeClusterNodePoolDetailResponseBodyStatusConditions[];
  /**
   * @remarks
   * 失敗したノードの数。
   * 
   * @example
   * 0
   */
  failedNodes?: number;
  /**
   * @remarks
   * 正常なノードの数。
   * 
   * @example
   * 3
   */
  healthyNodes?: number;
  /**
   * @remarks
   * 作成中のノードの数。
   * 
   * @example
   * 0
   */
  initialNodes?: number;
  /**
   * @remarks
   * オフラインノードの数。
   * 
   * @example
   * 0
   */
  offlineNodes?: number;
  /**
   * @remarks
   * 削除中のノードの数。
   * 
   * @example
   * 0
   */
  removingNodes?: number;
  /**
   * @remarks
   * 作業中のノードの数。
   * 
   * @example
   * 3
   */
  servingNodes?: number;
  /**
   * @remarks
   * ノードプールの状態。有効な値:
   * - `active`: ノードプールはアクティブな状態です。
   * - `scaling`: ノードプールはスケーリング中です。
   * - `removing`: ノードプールからノードが削除されています。
   * - `deleting`: ノードプールは削除中です。
   * - `updating`: ノードプールは更新中です。
   * 
   * @example
   * active
   */
  state?: string;
  /**
   * @remarks
   * ノードプール内のノードの総数。
   * 
   * @example
   * 3
   */
  totalNodes?: number;
  static names(): { [key: string]: string } {
    return {
      conditions: 'conditions',
      failedNodes: 'failed_nodes',
      healthyNodes: 'healthy_nodes',
      initialNodes: 'initial_nodes',
      offlineNodes: 'offline_nodes',
      removingNodes: 'removing_nodes',
      servingNodes: 'serving_nodes',
      state: 'state',
      totalNodes: 'total_nodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: { 'type': 'array', 'itemType': DescribeClusterNodePoolDetailResponseBodyStatusConditions },
      failedNodes: 'number',
      healthyNodes: 'number',
      initialNodes: 'number',
      offlineNodes: 'number',
      removingNodes: 'number',
      servingNodes: 'number',
      state: 'string',
      totalNodes: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBodyTeeConfig extends $dara.Model {
  /**
   * @remarks
   * 機密コンピューティングクラスターを有効にするかどうかを指定します。有効な値:
   * 
   * - true: 有効。
   * - false: 無効。
   * 
   * @example
   * false
   */
  teeEnable?: boolean;
  static names(): { [key: string]: string } {
    return {
      teeEnable: 'tee_enable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      teeEnable: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeClusterNodePoolDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * インテリジェント管理構成。
   */
  autoMode?: DescribeClusterNodePoolDetailResponseBodyAutoMode;
  /**
   * @remarks
   * ノードプールの auto scaling 構成。
   */
  autoScaling?: DescribeClusterNodePoolDetailResponseBodyAutoScaling;
  /**
   * @remarks
   * Lingjun ノードグループ情報 (フォーマット)。
   */
  efloNodeGroup?: DescribeClusterNodePoolDetailResponseBodyEfloNodeGroup;
  /**
   * @remarks
   * Pod ネットワークモードでホストネットワークモードを使用するかどうかを指定します。
   * - true: ホストネットワーク。Pod はホストのネットワークスタックを直接使用し、ホストと IP アドレスおよびポートを共有します。
   * - false: コンテナネットワーク。Pod は独立したネットワークスタックを持ち、ホストのネットワークポートを占有しません。
   * 
   * @example
   * true
   */
  hostNetwork?: boolean;
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジノードプールのネットワーク関連の構成。この値は、タイプが edge のノードプールに対してのみ意味を持ちます。
   */
  interconnectConfig?: DescribeClusterNodePoolDetailResponseBodyInterconnectConfig;
  /**
   * @remarks
   * エッジノードプールのネットワークタイプ。このパラメーターは、タイプが edge のノードプールに対してのみ有効です。有効な値:
   * 
   * - basic: パブリックネットワーク。クラウドノードプール内のノードは、パブリックネットワーク経由でクラウドノードと対話します。クラウドノードプール内のアプリケーションは、クラウド VPC の内部ネットワークに直接アクセスできません。
   * - private: 非公開ネットワーク。クラウドノードプール内のノードは、Express Connect 回線、VPN、または CEN を介してクラウドとオンプレミスネットワークを接続します。これにより、クラウドエッジ間の通信品質が向上し、より効果的なセキュリティ保証が提供されます。
   * 
   * @example
   * basic
   */
  interconnectMode?: string;
  /**
   * @remarks
   * エッジノードプール内のノードがレイヤー 3 ネットワーク経由で相互に通信する作業ができるかどうかを示します。
   * - true: 接続済み。ノードプール内のすべてのノードがレイヤー 3 ネットワーク経由で相互に通信できます。
   * - false: 切断済み。ノードプール内のすべてのノードはレイヤー 3 ネットワーク経由で相互に通信できません。
   * 
   * @example
   * true
   */
  intranet?: boolean;
  /**
   * @remarks
   * クラスター関連の構成。
   */
  kubernetesConfig?: DescribeClusterNodePoolDetailResponseBodyKubernetesConfig;
  /**
   * @remarks
   * マネージドノードプールの構成。
   */
  management?: DescribeClusterNodePoolDetailResponseBodyManagement;
  /**
   * @remarks
   * **[非推奨]**
   * 
   * エッジノードプールで許可されるノードの最大値。
   * 
   * @example
   * 10
   */
  maxNodes?: number;
  /**
   * @remarks
   * ノードコンポーネントのリスト。
   */
  nodeComponents?: DescribeClusterNodePoolDetailResponseBodyNodeComponents[];
  /**
   * @remarks
   * ノード構成。
   */
  nodeConfig?: DescribeClusterNodePoolDetailResponseBodyNodeConfig;
  /**
   * @remarks
   * ノードプールの構成。
   */
  nodepoolInfo?: DescribeClusterNodePoolDetailResponseBodyNodepoolInfo;
  /**
   * @remarks
   * ノードプールのスケーリンググループ構成。
   */
  scalingGroup?: DescribeClusterNodePoolDetailResponseBodyScalingGroup;
  /**
   * @remarks
   * ノードプールのステータス。
   */
  status?: DescribeClusterNodePoolDetailResponseBodyStatus;
  /**
   * @remarks
   * 機密コンピューティングクラスターの構成。
   */
  teeConfig?: DescribeClusterNodePoolDetailResponseBodyTeeConfig;
  static names(): { [key: string]: string } {
    return {
      autoMode: 'auto_mode',
      autoScaling: 'auto_scaling',
      efloNodeGroup: 'eflo_node_group',
      hostNetwork: 'host_network',
      interconnectConfig: 'interconnect_config',
      interconnectMode: 'interconnect_mode',
      intranet: 'intranet',
      kubernetesConfig: 'kubernetes_config',
      management: 'management',
      maxNodes: 'max_nodes',
      nodeComponents: 'node_components',
      nodeConfig: 'node_config',
      nodepoolInfo: 'nodepool_info',
      scalingGroup: 'scaling_group',
      status: 'status',
      teeConfig: 'tee_config',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoMode: DescribeClusterNodePoolDetailResponseBodyAutoMode,
      autoScaling: DescribeClusterNodePoolDetailResponseBodyAutoScaling,
      efloNodeGroup: DescribeClusterNodePoolDetailResponseBodyEfloNodeGroup,
      hostNetwork: 'boolean',
      interconnectConfig: DescribeClusterNodePoolDetailResponseBodyInterconnectConfig,
      interconnectMode: 'string',
      intranet: 'boolean',
      kubernetesConfig: DescribeClusterNodePoolDetailResponseBodyKubernetesConfig,
      management: DescribeClusterNodePoolDetailResponseBodyManagement,
      maxNodes: 'number',
      nodeComponents: { 'type': 'array', 'itemType': DescribeClusterNodePoolDetailResponseBodyNodeComponents },
      nodeConfig: DescribeClusterNodePoolDetailResponseBodyNodeConfig,
      nodepoolInfo: DescribeClusterNodePoolDetailResponseBodyNodepoolInfo,
      scalingGroup: DescribeClusterNodePoolDetailResponseBodyScalingGroup,
      status: DescribeClusterNodePoolDetailResponseBodyStatus,
      teeConfig: DescribeClusterNodePoolDetailResponseBodyTeeConfig,
    };
  }

  validate() {
    if(this.autoMode && typeof (this.autoMode as any).validate === 'function') {
      (this.autoMode as any).validate();
    }
    if(this.autoScaling && typeof (this.autoScaling as any).validate === 'function') {
      (this.autoScaling as any).validate();
    }
    if(this.efloNodeGroup && typeof (this.efloNodeGroup as any).validate === 'function') {
      (this.efloNodeGroup as any).validate();
    }
    if(this.interconnectConfig && typeof (this.interconnectConfig as any).validate === 'function') {
      (this.interconnectConfig as any).validate();
    }
    if(this.kubernetesConfig && typeof (this.kubernetesConfig as any).validate === 'function') {
      (this.kubernetesConfig as any).validate();
    }
    if(this.management && typeof (this.management as any).validate === 'function') {
      (this.management as any).validate();
    }
    if(Array.isArray(this.nodeComponents)) {
      $dara.Model.validateArray(this.nodeComponents);
    }
    if(this.nodeConfig && typeof (this.nodeConfig as any).validate === 'function') {
      (this.nodeConfig as any).validate();
    }
    if(this.nodepoolInfo && typeof (this.nodepoolInfo as any).validate === 'function') {
      (this.nodepoolInfo as any).validate();
    }
    if(this.scalingGroup && typeof (this.scalingGroup as any).validate === 'function') {
      (this.scalingGroup as any).validate();
    }
    if(this.status && typeof (this.status as any).validate === 'function') {
      (this.status as any).validate();
    }
    if(this.teeConfig && typeof (this.teeConfig as any).validate === 'function') {
      (this.teeConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

