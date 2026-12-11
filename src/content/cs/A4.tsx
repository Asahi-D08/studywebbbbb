import type { TopicNotes } from "@/content/types";
import { Callout, Def, Formula, Frac } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "机器学习是 IB CS 2027 新大纲的新增核心主题，涵盖数据预处理、监督学习（回归与分类）、无监督学习（聚类）、强化学习、模型评估与伦理影响，以及 HL 专属的神经网络、梯度下降与反向传播。",
    en: "Machine learning is a flagship topic in the 2027 IB CS syllabus, covering data preprocessing, supervised learning (regression and classification), unsupervised learning (clustering), reinforcement learning, evaluation and ethics, plus HL-only neural networks, gradient descent and backpropagation.",
  },
  sections: [
    {
      id: "ml-fundamentals",
      level: "both",
      title: { zh: "A4.1 机器学习基础与数据预处理", en: "A4.1 Machine learning fundamentals and data preprocessing" },
      body: {
        zh: (
          <>
            <Def term="Machine learning (ML)">
              让计算机在无需显式硬编码规则的情况下，从历史数据中自动学习模式（patterns）并对未知数据作出预测或决策的方法。
            </Def>
            <p><strong>传统编程</strong>：输入数据 + 人工编写规则 → 输出结果；<strong>机器学习</strong>：输入数据 + 期望输出（标签） → 学出模型（规则），再用模型预测新数据。</p>
            <h3>数据集划分与预处理</h3>
            <ul>
              <li><strong>特征（Features, X）与标签（Labels, y）：</strong>特征是输入属性（如房屋面积、地段），标签是预测目标（如房价）。</li>
              <li><strong>数据集拆分：</strong>通常划分为<strong>训练集（Training set）</strong>（拟合参数）、<strong>验证集（Validation set）</strong>（调超参数、防过拟合）和<strong>测试集（Test set）</strong>（最终无偏评估泛化能力，训练时绝不能窥探）。</li>
              <li><strong>数据预处理（Preprocessing）：</strong>清洗缺失值与异常值、去重、将类别特征编码为数字（如 one-hot encoding）、特征缩放/归一化（normalisation，如缩放到 [0, 1]，对 k-NN 和梯度下降至关重要）。</li>
            </ul>
            <Callout title="垃圾进，垃圾出（Garbage In, Garbage Out）">
              <p>模型质量高度依赖训练数据的代表性与准确性。若历史数据存在采样偏差（如某群体样本过少），模型会系统性放大这种偏见。</p>
            </Callout>
          </>
        ),
        en: (
          <>
            <Def term="Machine learning (ML)">
              Methods that enable computers to learn patterns from data and make predictions or decisions on unseen inputs without explicitly programmed rules.
            </Def>
            <p><strong>Traditional programming:</strong> data + hand-coded rules → output. <strong>Machine learning:</strong> data + target outputs → learned model, which then predicts on new inputs.</p>
            <h3>Dataset splits and preprocessing</h3>
            <ul>
              <li><strong>Features (X) vs Labels (y):</strong> Features are input attributes (e.g. floor area, location); the label is the target outcome (e.g. house price).</li>
              <li><strong>Train / Validation / Test split:</strong> Training fits model parameters; validation tunes hyperparameters and detects overfitting; the held-out test set measures true generalisation on unseen data.</li>
              <li><strong>Preprocessing:</strong> Handle missing values and outliers, deduplicate, encode categorical features (e.g. one-hot encoding) and scale/normalise numeric features (critical for distance-based models like k-NN and gradient descent).</li>
            </ul>
            <Callout title="Garbage in, garbage out">
              <p>Model performance depends heavily on data quality and representativeness. Historical or sampling bias in training data will be learned and amplified by the model.</p>
            </Callout>
          </>
        ),
      },
    },
    {
      id: "learning-paradigms",
      level: "both",
      title: { zh: "A4.2 三大机器学习范式与典型算法", en: "A4.2 Types of machine learning and core algorithms" },
      body: {
        zh: (
          <>
            <table>
              <thead>
                <tr>
                  <th>范式</th>
                  <th>数据要求</th>
                  <th>典型任务与算法</th>
                  <th>应用场景</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>监督学习（Supervised）</strong></td>
                  <td>带标签数据（有正确答案）。</td>
                  <td><strong>回归</strong>（预测连续值：线性回归）；<strong>分类</strong>（预测离散类别：k-NN、决策树）。</td>
                  <td>房价预测、垃圾邮件识别、医学影像诊断。</td>
                </tr>
                <tr>
                  <td><strong>无监督学习（Unsupervised）</strong></td>
                  <td>无标签数据。</td>
                  <td><strong>聚类（Clustering）</strong>（如 k-means）、降维、关联规则。</td>
                  <td>客户分群、异常检测、文档主题发现。</td>
                </tr>
                <tr>
                  <td><strong>强化学习（Reinforcement）</strong></td>
                  <td>无需静态标签；智能体（agent）与环境交互获取奖励（reward）。</td>
                  <td>试错学习最优策略（policy），平衡探索（exploration）与利用（exploitation）。</td>
                  <td>棋类 AI、机器人控制、自动驾驶路径规划。</td>
                </tr>
              </tbody>
            </table>
            <h3>必会基础算法直觉</h3>
            <ul>
              <li><strong>线性回归（Linear regression）：</strong>拟合直线 y = mx + c，使预测值与真实值的均方误差（MSE）最小。</li>
              <li><strong>k-近邻（k-NN）：</strong>找出距离待测点最近的 k 个训练样本，分类取多数投票，回归取平均值。k 过小易受噪声干扰（过拟合），k 过大则边界过于平滑（欠拟合）。</li>
              <li><strong>决策树（Decision tree）：</strong>根据特征条件逐层分裂节点（追求子节点纯度最高/熵最低），可解释性强，但单棵树易过拟合（随机森林通过集成多棵树缓解）。</li>
              <li><strong>k-means 聚类：</strong>随机选 k 个质心 → 将每个点分配到最近质心 → 重新计算每簇均值更新质心 → 重复至收敛。需事先指定 k 值。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <table>
              <thead>
                <tr>
                  <th>Paradigm</th>
                  <th>Data required</th>
                  <th>Core tasks &amp; algorithms</th>
                  <th>Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Supervised</strong></td>
                  <td>Labelled input–output pairs.</td>
                  <td><strong>Regression</strong> (continuous value: linear regression); <strong>Classification</strong> (discrete class: k-NN, decision trees).</td>
                  <td>House price estimation, spam filtering, medical diagnosis.</td>
                </tr>
                <tr>
                  <td><strong>Unsupervised</strong></td>
                  <td>Unlabelled data.</td>
                  <td><strong>Clustering</strong> (k-means), dimensionality reduction, association rules.</td>
                  <td>Customer segmentation, anomaly detection, topic grouping.</td>
                </tr>
                <tr>
                  <td><strong>Reinforcement</strong></td>
                  <td>No static labels; agent interacts with an environment for rewards.</td>
                  <td>Learns a policy maximising cumulative reward; balances exploration vs exploitation.</td>
                  <td>Game playing, robotics control, dynamic routing.</td>
                </tr>
              </tbody>
            </table>
            <h3>Core algorithm intuition</h3>
            <ul>
              <li><strong>Linear regression:</strong> Fits y = mx + c by minimising Mean Squared Error (MSE) between predictions and actual values.</li>
              <li><strong>k-Nearest Neighbours (k-NN):</strong> Finds the k closest training points (by Euclidean distance) and predicts by majority vote (classification) or mean (regression). Small k overfits noise; large k oversmooths boundaries.</li>
              <li><strong>Decision trees:</strong> Recursively split data on the most informative feature; highly interpretable, though deep trees overfit (mitigated by pruning or Random Forests).</li>
              <li><strong>k-means clustering:</strong> Pick k centroids → assign points to nearest centroid → recompute centroids as cluster means → repeat until convergence. Requires choosing k upfront.</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "evaluation-ethics",
      level: "both",
      title: { zh: "A4.3 模型评估、过拟合与 AI 伦理", en: "A4.3 Model evaluation, overfitting and AI ethics" },
      body: {
        zh: (
          <>
            <h3>过拟合（Overfitting）与欠拟合（Underfitting）</h3>
            <ul>
              <li><strong>欠拟合：</strong>模型过于简单，连训练集上的基本规律都没学到（训练误差和测试误差都高）。</li>
              <li><strong>过拟合：</strong>模型过度记忆了训练集的噪声与特例，<strong>训练准确率极高但测试准确率明显下降</strong>（泛化能力差）。</li>
              <li><strong>缓解过拟合：</strong>增加训练数据量、数据增强、简化模型/正则化、交叉验证（k-fold cross-validation）、早停（early stopping）。</li>
            </ul>
            <h3>分类评估指标与混淆矩阵（Confusion Matrix）</h3>
            <p>样本不平衡时（例如 99% 正常交易、1% 欺诈），单看准确率（Accuracy）极具误导性，需要结合 TP（真正）、FP（假正）、TN（真负）、FN（假负）：</p>
            <Formula>
              Precision = <Frac n="TP" d="TP + FP" /> &nbsp;&nbsp;|&nbsp;&nbsp;
              Recall = <Frac n="TP" d="TP + FN" /> &nbsp;&nbsp;|&nbsp;&nbsp;
              F1 = 2 × <Frac n="Precision × Recall" d="Precision + Recall" />
            </Formula>
            <ul>
              <li><strong>精确率（Precision）：</strong>预测为正的样本中真正为正的比例（关注减少误报，如垃圾邮件过滤）。</li>
              <li><strong>召回率（Recall）：</strong>所有真实正例中被找出来的比例（关注减少漏报，如癌症筛查）。</li>
            </ul>
            <Callout title="AI 与机器学习伦理考点">
              <ul>
                <li><strong>算法偏见与公平性：</strong>招聘、信贷或司法预测模型若基于带偏见的历史数据，可能歧视特定人群。</li>
                <li><strong>可解释性（Explainability / 黑箱问题）：</strong>深度学习难以解释为何做出某项决策，在高风险场景引发信任与追责难题。</li>
                <li><strong>隐私与数据同意：</strong>大规模收集个人数据训练模型涉及知情同意、数据泄露与监控风险。</li>
                <li><strong>责任归属（Accountability）与就业冲击：</strong>自动驾驶或医疗 AI 失误时由谁负责？</li>
              </ul>
            </Callout>
          </>
        ),
        en: (
          <>
            <h3>Overfitting vs underfitting</h3>
            <ul>
              <li><strong>Underfitting:</strong> Model is too simple to capture the underlying trend (poor performance on both training and test data).</li>
              <li><strong>Overfitting:</strong> Model memorises training noise and quirks — <strong>very high training accuracy but poor test accuracy</strong> (weak generalisation).</li>
              <li><strong>Mitigations:</strong> More/diverse training data, simpler model / regularisation, k-fold cross-validation, early stopping.</li>
            </ul>
            <h3>Confusion matrix and metrics</h3>
            <p>With imbalanced classes (e.g. 99% legitimate vs 1% fraud), raw accuracy misleads. Use True/False Positives and Negatives (TP, FP, TN, FN):</p>
            <Formula>
              Precision = <Frac n="TP" d="TP + FP" /> &nbsp;&nbsp;|&nbsp;&nbsp;
              Recall = <Frac n="TP" d="TP + FN" /> &nbsp;&nbsp;|&nbsp;&nbsp;
              F1 = 2 × <Frac n="Precision × Recall" d="Precision + Recall" />
            </Formula>
            <ul>
              <li><strong>Precision:</strong> Of predicted positives, how many are truly positive (prioritise when false positives are costly, e.g. spam filters).</li>
              <li><strong>Recall:</strong> Of actual positives, how many were caught (prioritise when false negatives are dangerous, e.g. disease screening).</li>
            </ul>
            <Callout title="Ethical implications of ML">
              <ul>
                <li><strong>Bias &amp; fairness:</strong> Historical bias in recruitment, credit or policing data leads to discriminatory predictions.</li>
                <li><strong>Explainability (black-box problem):</strong> Complex models cannot easily justify individual decisions in high-stakes domains.</li>
                <li><strong>Privacy &amp; consent:</strong> Harvesting personal datasets raises consent, surveillance and data-protection concerns.</li>
                <li><strong>Accountability:</strong> Clarifying legal and moral responsibility when autonomous systems make harmful mistakes.</li>
              </ul>
            </Callout>
          </>
        ),
      },
    },
    {
      id: "neural-networks",
      level: "hl",
      title: { zh: "A4.4 神经网络与深度学习", en: "A4.4 Neural networks and deep learning" },
      body: {
        zh: (
          <>
            <Def term="Artificial neural network (ANN)">
              受生物神经元启发的计算模型，由<strong>输入层</strong>、一个或多个<strong>隐藏层</strong>和<strong>输出层</strong>组成；每个神经元对输入做加权求和并加偏置，再经激活函数输出。
            </Def>
            <Formula>y = f( Σ(wᵢ · xᵢ) + b )</Formula>
            <ul>
              <li><strong>激活函数（Activation function）：</strong>引入非线性，使网络能拟合复杂函数。常见：<strong>ReLU</strong>（隐藏层最常用，缓解梯度消失）、<strong>Sigmoid</strong>（二分类输出 0–1 概率）、<strong>Softmax</strong>（多分类输出概率分布）。</li>
              <li><strong>前向传播（Forward propagation）：</strong>输入数据逐层计算得出预测值，并用<strong>损失函数（Loss function）</strong>（如 MSE 或交叉熵）衡量预测与真实标签的误差。</li>
              <li><strong>反向传播与梯度下降（Backpropagation &amp; Gradient Descent）：</strong>通过链式法则计算损失对每个权重的梯度，沿负梯度方向按<strong>学习率（learning rate）</strong>更新权重以逐步降低误差。学习率过大易震荡发散，过小则收敛极慢。</li>
            </ul>
            <h3>典型深度架构</h3>
            <ul>
              <li><strong>CNN（卷积神经网络）：</strong>利用卷积核提取局部空间特征（边缘、纹理、形状），擅长图像分类与目标检测。</li>
              <li><strong>RNN / Transformer：</strong>擅长处理序列数据（文本、语音、时间序列）；Transformer 凭借自注意力机制（self-attention）可并行处理长距离依赖，是现代大语言模型的基础。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <Def term="Artificial neural network (ANN)">
              A layered model inspired by biological neurons consisting of an <strong>input layer</strong>, one or more <strong>hidden layers</strong>, and an <strong>output layer</strong>; each neuron computes a weighted sum plus bias passed through an activation function.
            </Def>
            <Formula>y = f( Σ(wᵢ · xᵢ) + b )</Formula>
            <ul>
              <li><strong>Activation functions:</strong> Introduce non-linearity so networks can learn complex boundaries. Key ones: <strong>ReLU</strong> (default in hidden layers), <strong>Sigmoid</strong> (binary probability 0–1), <strong>Softmax</strong> (multi-class probability distribution).</li>
              <li><strong>Forward propagation &amp; loss:</strong> Inputs flow layer by layer to produce a prediction; a <strong>loss function</strong> (e.g. MSE or cross-entropy) measures error against the true label.</li>
              <li><strong>Backpropagation &amp; gradient descent:</strong> Applies the chain rule backwards from output to input to compute gradients, updating weights in the direction that reduces loss scaled by the <strong>learning rate</strong> (too high → overshoots/diverges; too low → slow convergence).</li>
            </ul>
            <h3>Deep learning architectures</h3>
            <ul>
              <li><strong>CNNs (Convolutional Neural Networks):</strong> Apply learned filters to extract spatial hierarchies (edges → shapes → objects) for computer vision.</li>
              <li><strong>RNNs &amp; Transformers:</strong> Model sequential data (text, speech, time series); Transformers use self-attention to capture long-range dependencies in parallel and power modern LLMs.</li>
            </ul>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme A4 Machine learning",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
