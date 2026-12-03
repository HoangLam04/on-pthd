import type { QuestionData, StudyPlanDay } from './types';

export const EXAM_DATETIME_ISO = '2026-12-08T08:00:00+07:00';
export const EXAM_WINDOW_LABEL = '08:00 – 12:00, Thứ Ba 08/12/2026 (GMT+7)';

export const DEFAULT_STUDY_PLAN: StudyPlanDay[] = [
  {
    id: 'day-1',
    dateIso: '2026-12-03',
    dayLabel: 'Thứ Năm 03/12',
    task: 'Học Câu 3 + ôn nhanh Câu 1–2 bằng flashcard',
    completed: false,
  },
  {
    id: 'day-2',
    dateIso: '2026-12-04',
    dayLabel: 'Thứ Sáu 04/12',
    task: 'Học Câu 4 + ôn Câu 1–3',
    completed: false,
  },
  {
    id: 'day-3',
    dateIso: '2026-12-05',
    dayLabel: 'Thứ Bảy 05/12',
    task: 'Học Câu 5 + ôn Câu 1–4',
    completed: false,
  },
  {
    id: 'day-4',
    dateIso: '2026-12-06',
    dayLabel: 'Chủ Nhật 06/12',
    task: 'Học Câu 6 + ôn Câu 1–5',
    completed: false,
  },
  {
    id: 'day-5',
    dateIso: '2026-12-07',
    dayLabel: 'Thứ Hai 07/12',
    task: 'Ôn tổng 6 câu, tập trung thẻ yếu + tự kiểm tra',
    completed: false,
  },
  {
    id: 'day-6',
    dateIso: '2026-12-08',
    dayLabel: 'Thứ Ba 08/12 (sáng thi)',
    task: 'Lướt sơ đồ + thẻ yếu 15–30 phút, không học mới',
    completed: false,
  },
];

export const QUESTIONS: QuestionData[] = [
  {
    id: 1,
    code: 'Câu 1',
    title: 'Lựa chọn PTDH',
    shortTitle: 'Lựa chọn PTDH',
    defaultStatus: 'review_needed',
    sections: [
      {
        id: 'q1-1',
        heading: '1.1. Phản biện ý kiến',
        blocks: [
          {
            type: 'paragraph',
            label: 'Ý kiến',
            text: '"Ưu tiên phương tiện hiện đại vì có nhiều ưu thế hơn phương tiện truyền thống".',
          },
          {
            type: 'paragraph',
            label: 'Quan điểm',
            text: 'Không đồng tình. Phương tiện tốt nhất là phương tiện phù hợp nhất với hoạt động học tập; cần phối hợp hài hòa cả hai loại.',
          },
          {
            type: 'table',
            table: {
              headers: ['', 'Phương tiện truyền thống', 'Phương tiện hiện đại'],
              rows: [
                [
                  'Ví dụ',
                  'Vật thật, mô hình, tranh ảnh, bản vẽ, bảng, tài liệu phát tay...',
                  'Máy chiếu, màn hình tương tác, camera, video, mô phỏng, thực tế ảo, cảm biến...',
                ],
                [
                  'Ưu điểm',
                  'Trực tiếp, hữu hình, dễ thao tác; quan sát nhiều góc; cầm, tháo, lắp, xoay, đo; sắp xếp thẻ; gắn nghề nghiệp, sản xuất; chuyển trải nghiệm thành khái niệm; không phụ thuộc điện, mạng.',
                  'Phóng to chi tiết nhỏ; trực quan hóa chuyển động bên trong, quá trình khó thấy; mô phỏng nhiều kịch bản, đổi tham số; kết hợp dữ liệu trực tiếp; hỗ trợ tự học, tương tác.',
                ],
                [
                  'Hạn chế',
                  'Khó phóng to chi tiết nhỏ; khó thấy cấu tạo bên trong, quá trình diễn biến nhanh; khó mô phỏng nhiều kịch bản, dữ liệu trực tiếp.',
                  'Không thay thế hoàn toàn thao tác vật thật; phụ thuộc điện, mạng, chi phí và năng lực khai thác của GV, HS.',
                ],
              ],
            },
          },
          {
            type: 'paragraph',
            label: 'Lí do không tuyệt đối hóa',
            text: 'Hai loại bổ trợ chức năng sư phạm cho nhau; tuyệt đối hóa phương tiện hiện đại làm mất trải nghiệm thao tác kĩ thuật đặc trưng môn Công nghệ và khó khả thi nơi thiếu thiết bị.',
          },
        ],
      },
      {
        id: 'q1-2',
        heading: '1.2. Các yếu tố cần xem xét khi lựa chọn PTDH',
        blocks: [
          {
            type: 'list',
            items: [
              'Mục tiêu và nhiệm vụ dạy học, học tập: Yêu cầu HS đạt được.',
              'Nội dung và phương pháp dạy học: Cần quan sát, mô phỏng, thao tác hay giao tiếp.',
              'Đặc điểm người học: Nhu cầu, trình độ, khả năng tiếp cận, hứng thú.',
              'Cơ sở vật chất kĩ thuật: Thiết bị, học liệu hiện có và chi phí.',
              'Thái độ và kĩ năng của GV: Năng lực, mức độ sẵn sàng khai thác.',
              'Không gian, ánh sáng và điều kiện lớp học: Diện tích (S), ánh sáng, thông gió, âm thanh, mạng, an toàn.',
            ],
          },
        ],
      },
      {
        id: 'q1-3',
        heading: '1.3. Nguyên tắc sử dụng PTDH theo nguyên tắc 3Đ',
        blocks: [
          {
            type: 'list',
            items: [
              'Đúng lúc: Xuất hiện đúng thời điểm nội dung, phương pháp cần, tránh đưa hàng loạt ngẫu nhiên (đặt vấn đề, dự đoán rồi xem video đối chiếu).',
              'Đúng chỗ: Đặt vị trí thuận lợi để HS quan sát, tương tác, bảo đảm chiếu sáng, thông gió, an toàn kĩ thuật và đúng vị trí chuỗi hoạt động học.',
              'Đúng cường độ: Thời lượng, tần suất hợp lí, tránh kéo dài, lặp lại giảm hiệu quả; gắn hoạt động nhận thức, không lạm dụng số lượng.',
            ],
          },
        ],
      },
      {
        id: 'q1-4',
        heading: '1.4. Vận dụng trong môn Công nghệ',
        blocks: [
          { type: 'paragraph', label: 'Nội dung', text: 'Hệ thống truyền lực' },
          { type: 'subheading', text: 'Yêu cầu cần đạt (YCCĐ)' },
          {
            type: 'list',
            items: [
              'Trình bày được cấu tạo và hoạt động của các bộ phận chính của hệ thống truyền lực;',
              'Nhận biết được ý nghĩa của việc sử dụng đúng cách và bảo dưỡng định kì hệ thống truyền lực.',
            ],
          },
          { type: 'subheading', text: 'Lựa chọn PTDH' },
          {
            type: 'table',
            table: {
              headers: [
                '',
                'Mô hình hệ thống truyền lực ô tô',
                'Video mô phỏng 3D hệ thống truyền lực',
                'Phiếu học tập kèm sơ đồ khối và tình huống thực tiễn',
              ],
              rows: [
                [
                  'Mục tiêu',
                  'Trình bày cấu tạo, vị trí các bộ phận chính (li hợp, hộp số, các đăng, truyền lực chính, vi sai) và vị trí cần kiểm tra, bảo dưỡng.',
                  'Giải thích hoạt động các bộ phận, đường truyền mô-men quay và ý nghĩa sang số, cắt li hợp đúng cách tránh mòn, hỏng.',
                  'Hệ thống hóa cấu tạo, hoạt động các bộ phận và phân tích ý nghĩa sử dụng đúng cách, bảo dưỡng định kì.',
                ],
                [
                  'Nội dung',
                  'Kết cấu cơ khí không gian ba chiều nhiều chi tiết, cần quan sát đa góc và xoay thử trực tiếp.',
                  'Quá trình đóng ngắt li hợp, ăn khớp bánh răng diễn ra trong vỏ kín, tốc độ nhanh, khó thấy trên mô hình tĩnh.',
                  'Khái quát đường truyền mô-men qua sơ đồ khối, bảng chức năng và tình huống sử dụng, bảo dưỡng (đạp nửa côn, quên thay dầu hộp số).',
                ],
                [
                  'Đặc điểm người học',
                  'HS lớp 11 ưa trực quan vật thể nổi, dễ hình dung cấu trúc phức tạp khi cầm nắm, xoay chuyển.',
                  'HS THPT quen học liệu số động, dễ theo dõi chuyển động liên tục và đối chiếu dự đoán.',
                  'Rèn tư duy hệ thống, khả năng vận dụng thực tiễn; giảm chép bài thụ động.',
                ],
                [
                  'Điều kiện tổ chức dạy học',
                  'Có trong danh mục thiết bị tối thiểu; chia nhóm 4–6 HS, không phụ thuộc điện, mạng.',
                  'Dùng máy tính, máy chiếu sẵn có tại lớp; trình chiếu cả lớp trong điều kiện đủ ánh sáng.',
                  'Chi phí thấp, dễ in phát cho cá nhân, nhóm thực hiện tại lớp học thông thường.',
                ],
              ],
            },
          },
          { type: 'subheading', text: 'Cách phối hợp các phương tiện dạy học' },
          {
            type: 'list',
            items: [
              'B1: Phát PHT_1 và mô hình để nhóm HS quan sát cấu tạo, vị trí các bộ phận chính, xoay thử trục dẫn động và dự đoán đường truyền mô-men quay.',
              'B2: Chiếu video mô phỏng 3D (dừng tương tác tại li hợp, hộp số, vi sai) để HS thấy rõ chuyển động bên trong, đối chiếu dự đoán, giải thích hoạt động từng bộ phận.',
              'B3: HS hoàn thiện sơ đồ khối, bảng hoạt động trên PHT_1 và thảo luận tình huống về ý nghĩa sử dụng đúng cách, bảo dưỡng định kì để báo cáo, chuẩn hóa kiến thức.',
            ],
          },
          { type: 'subheading', text: 'Bảng kiểm' },
          {
            type: 'list',
            items: [
              'Hoàn thành sơ đồ khối, bảng hoạt động, tình huống trên PHT_1 trong 20 phút.',
              'Chỉ đúng vị trí, nêu đủ 5 bộ phận chính (li hợp, hộp số, các đăng, truyền lực chính, vi sai) trên mô hình.',
              'Xếp đúng thứ tự đường truyền mô-men từ động cơ đến bánh xe chủ động.',
              'Giải thích đúng nguyên lí đóng ngắt li hợp, đổi tỉ số truyền hộp số.',
              'Nêu ít nhất 2 hậu quả kĩ thuật khi sử dụng sai hoặc không bảo dưỡng định kì.',
            ],
          },
        ],
      },
    ],
    mindMap: {
      id: 'm1',
      label: 'Câu 1. Lựa chọn PTDH',
      children: [
        {
          id: 'm1-1',
          label: '1.1. Phản biện ý kiến',
          detail: 'Không đồng tình ưu tiên tuyệt đối PT hiện đại; chọn PT phù hợp nhất, phối hợp hài hòa cả hai.',
          children: [
            {
              id: 'm1-1-1',
              label: 'PT truyền thống',
              detail: 'VD: vật thật, mô hình, tranh ảnh, bản vẽ, bảng, phiếu phát tay. Ưu: trực tiếp, thao tác cầm/tháo/lắp/đo, không phụ thuộc điện/mạng. Hạn chế: khó phóng to, khó thấy cấu tạo bên trong & quá trình nhanh.',
            },
            {
              id: 'm1-1-2',
              label: 'PT hiện đại',
              detail: 'VD: máy chiếu, màn hình tương tác, camera, video, mô phỏng, VR, cảm biến. Ưu: phóng to, trực quan chuyển động bên trong, đổi tham số, dữ liệu trực tiếp. Hạn chế: không thay thế vật thật, phụ thuộc điện/mạng/chi phí/năng lực.',
            },
            {
              id: 'm1-1-3',
              label: 'Lí do không tuyệt đối hóa',
              detail: 'Hai loại bổ trợ sư phạm; tuyệt đối hóa PT hiện đại làm mất thao tác kĩ thuật đặc trưng môn Công nghệ và khó khả thi nơi thiếu thiết bị.',
            },
          ],
        },
        {
          id: 'm1-2',
          label: '1.2. 6 yếu tố lựa chọn PTDH',
          children: [
            { id: 'm1-2-1', label: 'Mục tiêu & nhiệm vụ dạy học', detail: 'Yêu cầu HS cần đạt được.' },
            { id: 'm1-2-2', label: 'Nội dung & phương pháp DH', detail: 'Cần quan sát, mô phỏng, thao tác hay giao tiếp.' },
            { id: 'm1-2-3', label: 'Đặc điểm người học', detail: 'Nhu cầu, trình độ, khả năng tiếp cận, hứng thú.' },
            { id: 'm1-2-4', label: 'Cơ sở vật chất kĩ thuật', detail: 'Thiết bị, học liệu hiện có và chi phí.' },
            { id: 'm1-2-5', label: 'Thái độ & kĩ năng của GV', detail: 'Năng lực và mức độ sẵn sàng khai thác.' },
            { id: 'm1-2-6', label: 'Không gian & điều kiện lớp', detail: 'Diện tích, ánh sáng, thông gió, âm thanh, mạng, an toàn.' },
          ],
        },
        {
          id: 'm1-3',
          label: '1.3. Nguyên tắc 3Đ',
          children: [
            { id: 'm1-3-1', label: 'Đúng lúc', detail: 'Đúng thời điểm nội dung, PP cần; tránh đưa hàng loạt (đặt vấn đề, dự đoán rồi xem video đối chiếu).' },
            { id: 'm1-3-2', label: 'Đúng chỗ', detail: 'Vị trí thuận lợi quan sát/tương tác; bảo đảm chiếu sáng, thông gió, an toàn, đúng vị trí chuỗi hoạt động.' },
            { id: 'm1-3-3', label: 'Đúng cường độ', detail: 'Thời lượng, tần suất hợp lí; gắn hoạt động nhận thức, không kéo dài hay lạm dụng số lượng.' },
          ],
        },
        {
          id: 'm1-4',
          label: '1.4. Vận dụng: Hệ thống truyền lực',
          detail: 'YCCĐ: cấu tạo & hoạt động bộ phận chính; ý nghĩa sử dụng đúng cách và bảo dưỡng định kì.',
          children: [
            {
              id: 'm1-4-1',
              label: '3 PTDH được chọn',
              detail: '(1) Mô hình hệ thống truyền lực ô tô (4–6 HS/nhóm, quan sát đa góc 5 bộ phận); (2) Video mô phỏng 3D (thấy chuyển động vỏ kín, đóng ngắt li hợp, ăn khớp bánh răng); (3) PHT kèm sơ đồ khối & tình huống thực tiễn (đạp nửa côn, quên thay dầu hộp số).',
            },
            {
              id: 'm1-4-2',
              label: 'Cách phối hợp (3 bước)',
              detail: 'B1: Phát PHT_1 + mô hình quan sát, xoay thử, dự đoán đường truyền mô-men. B2: Chiếu video 3D (dừng tại li hợp, hộp số, vi sai) đối chiếu, giải thích. B3: Hoàn thiện sơ đồ khối, bảng hoạt động, thảo luận tình huống & chuẩn hóa.',
            },
            {
              id: 'm1-4-3',
              label: 'Bảng kiểm (5 tiêu chí)',
              detail: 'Hoàn thành PHT_1 trong 20 phút; chỉ & nêu đủ 5 bộ phận (li hợp, hộp số, các đăng, truyền lực chính, vi sai); xếp đúng thứ tự truyền mô-men; giải thích đúng li hợp & đổi tỉ số truyền; nêu ≥ 2 hậu quả kĩ thuật.',
            },
          ],
        },
      ],
    },
    flashcards: [
      {
        id: 'fc1-1',
        questionId: 1,
        sectionLabel: '1.1. Phản biện ý kiến',
        front: 'Quan điểm đúng trước ý kiến "ưu tiên phương tiện hiện đại hơn phương tiện truyền thống" là gì?',
        back: 'Không đồng tình. Phương tiện tốt nhất là phương tiện phù hợp nhất với hoạt động học tập; cần phối hợp hài hòa cả phương tiện truyền thống và hiện đại.',
      },
      {
        id: 'fc1-2',
        questionId: 1,
        sectionLabel: '1.1. Phản biện ý kiến',
        front: 'Nêu ưu điểm và hạn chế cốt lõi của phương tiện dạy học truyền thống.',
        back: 'Ưu điểm: trực tiếp, hữu hình, cầm/tháo/lắp/xoay/đo đa góc, gắn nghề nghiệp, chuyển trải nghiệm thành khái niệm, không phụ thuộc điện/mạng.\nHạn chế: khó phóng to chi tiết nhỏ, khó thấy cấu tạo bên trong/quá trình nhanh, khó mô phỏng nhiều kịch bản và dữ liệu trực tiếp.',
      },
      {
        id: 'fc1-3',
        questionId: 1,
        sectionLabel: '1.1. Phản biện ý kiến',
        front: 'Nêu ưu điểm và hạn chế cốt lõi của phương tiện dạy học hiện đại.',
        back: 'Ưu điểm: phóng to chi tiết nhỏ, trực quan hóa chuyển động bên trong/quá trình khó thấy, mô phỏng nhiều kịch bản & đổi tham số, kết hợp dữ liệu trực tiếp, hỗ trợ tự học/tương tác.\nHạn chế: không thay thế hoàn toàn thao tác vật thật; phụ thuộc điện, mạng, chi phí và năng lực khai thác của GV, HS.',
      },
      {
        id: 'fc1-4',
        questionId: 1,
        sectionLabel: '1.1. Phản biện ý kiến',
        front: 'Vì sao không được tuyệt đối hóa phương tiện dạy học hiện đại trong môn Công nghệ?',
        back: 'Hai loại bổ trợ chức năng sư phạm cho nhau; tuyệt đối hóa phương tiện hiện đại làm mất trải nghiệm thao tác kĩ thuật đặc trưng môn Công nghệ và khó khả thi ở nơi thiếu thiết bị.',
      },
      {
        id: 'fc1-5',
        questionId: 1,
        sectionLabel: '1.2. Yếu tố lựa chọn',
        front: 'Kể tên đầy đủ 6 yếu tố cần xem xét khi lựa chọn PTDH.',
        back: '1. Mục tiêu và nhiệm vụ dạy học, học tập\n2. Nội dung và phương pháp dạy học\n3. Đặc điểm người học\n4. Cơ sở vật chất kĩ thuật\n5. Thái độ và kĩ năng của GV\n6. Không gian, ánh sáng và điều kiện lớp học (S, ánh sáng, thông gió, âm thanh, mạng, an toàn).',
      },
      {
        id: 'fc1-6',
        questionId: 1,
        sectionLabel: '1.3. Nguyên tắc 3Đ',
        front: 'Trình bày nguyên tắc 3Đ khi sử dụng PTDH.',
        back: '• Đúng lúc: xuất hiện đúng thời điểm nội dung, PP cần (đặt vấn đề, dự đoán rồi đối chiếu), tránh đưa hàng loạt.\n• Đúng chỗ: đặt vị trí thuận lợi quan sát/tương tác, đảm bảo chiếu sáng, thông gió, an toàn, đúng vị trí chuỗi hoạt động.\n• Đúng cường độ: thời lượng, tần suất hợp lí, gắn hoạt động nhận thức, không lạm dụng.',
      },
      {
        id: 'fc1-7',
        questionId: 1,
        sectionLabel: '1.4. Vận dụng Công nghệ',
        front: 'Trong vận dụng Câu 1 (Hệ thống truyền lực), YCCĐ gồm những gì?',
        back: '1. Trình bày được cấu tạo và hoạt động của các bộ phận chính của hệ thống truyền lực.\n2. Nhận biết được ý nghĩa của việc sử dụng đúng cách và bảo dưỡng định kì hệ thống truyền lực.',
      },
      {
        id: 'fc1-8',
        questionId: 1,
        sectionLabel: '1.4. Vận dụng Công nghệ',
        front: '3 PTDH được chọn cho bài Hệ thống truyền lực là gì và mỗi loại giải quyết nội dung nào?',
        back: '1. Mô hình hệ thống truyền lực ô tô: kết cấu cơ khí 3D nhiều chi tiết, quan sát đa góc, xoay thử (nhóm 4–6 HS).\n2. Video mô phỏng 3D: thấy đóng ngắt li hợp, ăn khớp bánh răng trong vỏ kín tốc độ nhanh.\n3. PHT kèm sơ đồ khối & tình huống thực tiễn: hệ thống hóa đường truyền mô-men, tình huống đạp nửa côn, quên thay dầu hộp số.',
      },
      {
        id: 'fc1-9',
        questionId: 1,
        sectionLabel: '1.4. Vận dụng Công nghệ',
        front: 'Nêu 3 bước phối hợp PTDH trong bài Hệ thống truyền lực.',
        back: '• B1: Phát PHT_1 + mô hình để nhóm HS quan sát cấu tạo, vị trí, xoay thử trục dẫn động và dự đoán đường truyền mô-men quay.\n• B2: Chiếu video mô phỏng 3D (dừng tương tác tại li hợp, hộp số, vi sai) để thấy chuyển động bên trong, đối chiếu dự đoán, giải thích hoạt động.\n• B3: Hoàn thiện sơ đồ khối, bảng hoạt động trên PHT_1, thảo luận tình huống sử dụng/bảo dưỡng, báo cáo và chuẩn hóa.',
      },
      {
        id: 'fc1-10',
        questionId: 1,
        sectionLabel: '1.4. Bảng kiểm',
        front: 'Kể tên 5 bộ phận chính của hệ thống truyền lực và 5 tiêu chí bảng kiểm bài Hệ thống truyền lực.',
        back: '5 bộ phận: li hợp, hộp số, các đăng, truyền lực chính, vi sai.\nBảng kiểm: (1) Hoàn thành PHT_1 trong 20 phút; (2) Chỉ đúng vị trí & nêu đủ 5 bộ phận trên mô hình; (3) Xếp đúng thứ tự truyền mô-men từ động cơ đến bánh xe chủ động; (4) Giải thích đúng đóng ngắt li hợp, đổi tỉ số truyền hộp số; (5) Nêu ít nhất 2 hậu quả kĩ thuật khi dùng sai/không bảo dưỡng định kì.',
      },
    ],
  },
  {
    id: 2,
    code: 'Câu 2',
    title: 'Phương tiện dạy học truyền thống trong lớp học hiện đại',
    shortTitle: 'PTDH truyền thống',
    defaultStatus: 'review_needed',
    sections: [
      {
        id: 'q2-1',
        heading: '2.1. Ưu điểm, hạn chế, giá trị sư phạm của vật thật, mô hình, maket',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['', 'Vật thật', 'Mô hình', 'Maket'],
              rows: [
                [
                  'Ưu điểm',
                  'Nguyên vẹn tính thực tế; quan sát nhiều góc; cầm, tháo, lắp, xoay, đo trực tiếp; không cần điện, mạng.',
                  'Thể hiện cấu tạo, bộ phận, mối liên hệ, nguyên lí một phần hoặc toàn bộ đối tượng; phóng to, thu nhỏ, cắt bổ; thao tác an toàn.',
                  'Phản ánh hình dạng, diện mạo bên ngoài, bố cục không gian tổng thể; dễ thấy tỉ lệ.',
                ],
                [
                  'Hạn chế',
                  'Cồng kềnh, tốn kém, dễ mất an toàn; khó phóng to chi tiết nhỏ, thấy cấu tạo bên trong.',
                  'Giản lược so với thực tế, thiếu cảm giác vật liệu, thông số vận hành thật.',
                  'Không thể hiện hoạt động bên trong; ít thông tin hơn mô hình; không vận hành được.',
                ],
                [
                  'Giá trị sư phạm',
                  'Chuyển trải nghiệm cụ thể thành khái niệm; gắn với nghề nghiệp, sản xuất.',
                  'Trực quan hóa cấu trúc, cơ chế bên trong khó thấy, rèn tư duy kĩ thuật.',
                  'Hình thành biểu tượng không gian, thẩm mĩ tổng thể trước khi học chi tiết kĩ thuật.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'q2-2',
        heading: '2.2. Phân biệt vật thật, mô hình, maket',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['', 'Vật thật', 'Mô hình', 'Maket'],
              rows: [
                [
                  'Ví dụ',
                  'Công tắc, cầu dao, aptomat, dây dẫn điện thật; HS quan sát hình dạng, cấu tạo và nhận biết thiết bị.',
                  'Mô hình bảng điện có công tắc, ổ cắm, aptomat được lắp đặt theo sơ đồ; HS quan sát cách đấu nối và nguyên lý hoạt động.',
                  'Bản dựng thu nhỏ một căn nhà có bố trí các thiết bị điện, đường dây và vị trí chiếu sáng; HS quan sát cách tổ chức hệ thống điện trong không gian tổng thể.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'q2-3',
        heading: '2.3. Thiết kế một phương tiện truyền thống phù hợp',
        blocks: [
          {
            type: 'paragraph',
            label: 'Nội dung chọn',
            text: 'Mạch điện điều khiển đơn giản dùng mô đun cảm biến ánh sáng.',
          },
          {
            type: 'paragraph',
            label: 'YCCĐ',
            text: 'Vẽ, mô tả sơ đồ khối và lắp ráp được mạch điện điều khiển đơn giản dùng mô đun cảm biến ánh sáng.',
          },
          {
            type: 'paragraph',
            label: 'Phương tiện truyền thống',
            text: 'Phiếu hướng dẫn thực hành, kèm bộ 6 thẻ kí hiệu (nguồn, cảm biến ánh sáng, rơ-le, tải, dây dẫn, mũi tên).',
          },
          { type: 'subheading', text: 'Cấu trúc và nội dung chính' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Mục tiêu, thông số linh kiện;',
              'Khung ghép sơ đồ khối, sơ đồ nối dây;',
              'Quy trình 4 bước lắp ráp kèm ô kiểm tra an toàn.',
            ],
          },
          {
            type: 'subheading',
            text: 'Đề xuất cách chuyển đổi sản phẩm sang dạng số',
          },
          {
            type: 'paragraph',
            text: 'Chuyển PHT_1 thành học liệu số tương tác gắn mã QR, gồm:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Ảnh số cận cảnh chú thích màu chân VCC, GND, DO/AO trên cảm biến.',
              'Video hướng dẫn (60 giây) thao tác nối dây chuẩn và cảnh báo ngược cực.',
              'Mô phỏng mạch điện tử cho phép HS kéo thả linh kiện, chỉnh độ sáng ảo để thử đèn.',
            ],
          },
          {
            type: 'subheading',
            text: 'Phương án kết hợp Analog–Digital trong tổ chức hoạt động học tập',
          },
          {
            type: 'paragraph',
            label: 'Hoạt động',
            text: 'Lắp ráp mạch điện điều khiển dùng mô đun cảm biến ánh sáng (35 phút)',
          },
          { type: 'subheading', text: 'a. Mục tiêu' },
          {
            type: 'list',
            items: [
              'Vẽ, mô tả được sơ đồ khối mạch điện điều khiển đơn giản.',
              'Lắp ráp được mạch điện điều khiển đơn giản dùng mô đun cảm biến ánh sáng.',
            ],
          },
          { type: 'subheading', text: 'b. Nội dung' },
          {
            type: 'paragraph',
            text: 'GV dùng dạy học thực hành kết hợp trực quan, thảo luận nhóm nhỏ (4 HS/nhóm):',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Phần dùng bản vật lí: HS ghép bộ thẻ kí hiệu trên PHT_1 thành sơ đồ khối, lắp linh kiện thật trên bảng mạch và đánh dấu tiến độ. Lí do: thẻ rời, linh kiện thật rèn kĩ năng cầm nắm, đấu nối trực tiếp, tăng tương tác nhóm, không phụ thuộc thiết bị số.',
              'Phần dùng bản số: Trước khi cấp nguồn, HS quét mã QR trên PHT_1 xem ảnh số phóng đại chân cảm biến, chạy thử mô phỏng và đối chiếu video hướng dẫn. Lí do: khắc phục hạn chế kí hiệu nhỏ trên linh kiện thật, kiểm chứng logic mạch an toàn, tránh chập cháy.',
            ],
          },
          { type: 'subheading', text: 'c. Sản phẩm' },
          {
            type: 'paragraph',
            text: 'Sơ đồ khối ghép đúng từ bộ thẻ trên PHT_1 và mạch điện thật hoạt động đúng (đèn sáng khi che cảm biến).',
          },
          { type: 'subheading', text: 'd. Tổ chức thực hiện' },
          {
            type: 'list',
            items: [
              'B1: Giao NVHT. GV chia nhóm 4 HS, phát PHT_1, bộ thẻ kí hiệu, linh kiện, nêu bảng kiểm.',
              'B2: Thực hiện NVHT. HS phối hợp bản vật lí, bản số như mục nội dung; GV quan sát, hỗ trợ.',
              'B3: Báo cáo, thảo luận. Đại diện 2 nhóm trình bày sơ đồ khối, vận hành mạch; lớp nhận xét.',
              'B4: Kết luận. GV chuẩn hóa quy trình đấu nối an toàn, đánh giá SP bằng bảng kiểm.',
            ],
          },
          { type: 'subheading', text: 'e. Bảng kiểm' },
          {
            type: 'list',
            items: [
              'Hoàn thành ghép sơ đồ khối và lắp mạch trong 25 phút.',
              'Ghép đúng thứ tự 4 khối (nguồn, cảm biến, điều khiển, tải) trên PHT_1.',
              'Nối đúng 100% chân nguồn (VCC, GND) và chân tín hiệu cảm biến.',
              'Đèn bật sáng khi che tối cảm biến và tắt khi chiếu sáng.',
              'Không xảy ra chạm chập dây dẫn khi cấp nguồn thử nghiệm.',
            ],
          },
        ],
      },
    ],
    mindMap: {
      id: 'm2',
      label: 'Câu 2. PTDH truyền thống trong lớp học hiện đại',
      children: [
        {
          id: 'm2-1',
          label: '2.1 & 2.2. Vật thật, Mô hình, Maket',
          children: [
            {
              id: 'm2-1-1',
              label: 'Vật thật',
              detail: 'Ưu: thực tế nguyên vẹn, cầm/tháo/lắp/đo, không cần điện/mạng. Hạn chế: cồng kềnh, tốn kém, dễ mất an toàn, khó thấy bên trong. Giá trị SP: chuyển trải nghiệm thành khái niệm, gắn nghề nghiệp. VD: công tắc, cầu dao, aptomat, dây dẫn điện thật.',
            },
            {
              id: 'm2-1-2',
              label: 'Mô hình',
              detail: 'Ưu: thể hiện cấu tạo, mối liên hệ, nguyên lí; phóng to/thu nhỏ/cắt bổ; an toàn. Hạn chế: giản lược, thiếu cảm giác vật liệu/thông số thật. Giá trị SP: trực quan cơ chế bên trong, rèn tư duy kĩ thuật. VD: mô hình bảng điện lắp công tắc, ổ cắm, aptomat.',
            },
            {
              id: 'm2-1-3',
              label: 'Maket',
              detail: 'Ưu: phản ánh hình dạng bên ngoài, bố cục không gian tổng thể, tỉ lệ. Hạn chế: không thể hiện hoạt động bên trong, ít thông tin, không vận hành được. Giá trị SP: hình thành biểu tượng không gian, thẩm mĩ tổng thể. VD: bản dựng thu nhỏ căn nhà bố trí thiết bị điện, đường dây, chiếu sáng.',
            },
          ],
        },
        {
          id: 'm2-2',
          label: '2.3. Thiết kế PTDH & Chuyển đổi số',
          detail: 'Nội dung: Mạch điện điều khiển đơn giản dùng mô đun cảm biến ánh sáng.',
          children: [
            {
              id: 'm2-2-1',
              label: 'PT truyền thống',
              detail: 'Phiếu hướng dẫn thực hành + bộ 6 thẻ kí hiệu (nguồn, cảm biến ánh sáng, rơ-le, tải, dây dẫn, mũi tên). 3 phần: mục tiêu & thông số; khung ghép sơ đồ khối & nối dây; quy trình 4 bước kèm ô kiểm tra an toàn.',
            },
            {
              id: 'm2-2-2',
              label: 'Chuyển sang dạng số (QR)',
              detail: 'Gắn mã QR trên PHT_1 gồm: (1) Ảnh cận cảnh chú thích màu chân VCC, GND, DO/AO; (2) Video 60s nối dây chuẩn & cảnh báo ngược cực; (3) Mô phỏng mạch kéo thả, chỉnh độ sáng ảo thử đèn.',
            },
          ],
        },
        {
          id: 'm2-3',
          label: 'Kết hợp Analog–Digital (35 phút)',
          children: [
            {
              id: 'm2-3-1',
              label: 'Phần vật lí vs Phần số',
              detail: 'Vật lí: ghép thẻ kí hiệu + lắp linh kiện thật (rèn cầm nắm, đấu nối, tương tác nhóm, không phụ thuộc số). Số: quét QR xem ảnh chân, chạy thử mô phỏng, xem video trước khi cấp nguồn (khắc phục kí hiệu nhỏ, kiểm chứng logic an toàn, tránh chập cháy).',
            },
            {
              id: 'm2-3-2',
              label: 'Tổ chức 4 bước (B1–B4)',
              detail: 'B1: Chia nhóm 4 HS, phát PHT_1, thẻ, linh kiện, bảng kiểm. B2: Phối hợp vật lí–số, GV hỗ trợ. B3: 2 nhóm trình bày sơ đồ, vận hành mạch. B4: Chuẩn hóa quy trình an toàn, đánh giá SP.',
            },
            {
              id: 'm2-3-3',
              label: 'Bảng kiểm (5 tiêu chí)',
              detail: 'Hoàn thành trong 25 phút; ghép đúng 4 khối (nguồn, cảm biến, điều khiển, tải); nối đúng 100% VCC/GND & tín hiệu; đèn sáng khi che tối & tắt khi chiếu sáng; không chạm chập khi cấp nguồn.',
            },
          ],
        },
      ],
    },
    flashcards: [
      {
        id: 'fc2-1',
        questionId: 2,
        sectionLabel: '2.1. Vật thật',
        front: 'Nêu ưu điểm, hạn chế và giá trị sư phạm của Vật thật.',
        back: '• Ưu: nguyên vẹn thực tế, quan sát nhiều góc, cầm/tháo/lắp/xoay/đo trực tiếp, không cần điện/mạng.\n• Hạn chế: cồng kềnh, tốn kém, dễ mất an toàn, khó phóng to chi tiết nhỏ/thấy cấu tạo bên trong.\n• Giá trị SP: chuyển trải nghiệm cụ thể thành khái niệm; gắn với nghề nghiệp, sản xuất.',
      },
      {
        id: 'fc2-2',
        questionId: 2,
        sectionLabel: '2.1. Mô hình',
        front: 'Nêu ưu điểm, hạn chế và giá trị sư phạm của Mô hình.',
        back: '• Ưu: thể hiện cấu tạo, bộ phận, mối liên hệ, nguyên lí một phần/toàn bộ; phóng to, thu nhỏ, cắt bổ; thao tác an toàn.\n• Hạn chế: giản lược so với thực tế, thiếu cảm giác vật liệu và thông số vận hành thật.\n• Giá trị SP: trực quan hóa cấu trúc, cơ chế bên trong khó thấy; rèn tư duy kĩ thuật.',
      },
      {
        id: 'fc2-3',
        questionId: 2,
        sectionLabel: '2.1. Maket',
        front: 'Nêu ưu điểm, hạn chế và giá trị sư phạm của Maket.',
        back: '• Ưu: phản ánh hình dạng, diện mạo bên ngoài, bố cục không gian tổng thể; dễ thấy tỉ lệ.\n• Hạn chế: không thể hiện hoạt động bên trong, ít thông tin hơn mô hình, không vận hành được.\n• Giá trị SP: hình thành biểu tượng không gian, thẩm mĩ tổng thể trước khi học chi tiết kĩ thuật.',
      },
      {
        id: 'fc2-4',
        questionId: 2,
        sectionLabel: '2.2. Phân biệt',
        front: 'Cho ví dụ phân biệt Vật thật, Mô hình và Maket trong lĩnh vực điện.',
        back: '• Vật thật: công tắc, cầu dao, aptomat, dây dẫn điện thật (nhận biết hình dạng, cấu tạo).\n• Mô hình: mô hình bảng điện có công tắc, ổ cắm, aptomat lắp theo sơ đồ (quan sát đấu nối, nguyên lí).\n• Maket: bản dựng thu nhỏ một căn nhà có bố trí thiết bị điện, đường dây, vị trí chiếu sáng (tổ chức hệ thống trong không gian tổng thể).',
      },
      {
        id: 'fc2-5',
        questionId: 2,
        sectionLabel: '2.3. Thiết kế PTDH',
        front: 'Phương tiện truyền thống được thiết kế cho bài mạch cảm biến ánh sáng gồm gì và có cấu trúc thế nào?',
        back: 'Phiếu hướng dẫn thực hành kèm bộ 6 thẻ kí hiệu (nguồn, cảm biến ánh sáng, rơ-le, tải, dây dẫn, mũi tên).\nCấu trúc 3 phần: (1) mục tiêu, thông số linh kiện; (2) khung ghép sơ đồ khối, sơ đồ nối dây; (3) quy trình 4 bước lắp ráp kèm ô kiểm tra an toàn.',
      },
      {
        id: 'fc2-6',
        questionId: 2,
        sectionLabel: '2.3. Chuyển đổi số',
        front: 'Đề xuất 3 thành phần khi chuyển PHT_1 sang học liệu số gắn mã QR.',
        back: '1. Ảnh số cận cảnh chú thích màu chân VCC, GND, DO/AO trên cảm biến.\n2. Video hướng dẫn (60 giây) thao tác nối dây chuẩn và cảnh báo ngược cực.\n3. Mô phỏng mạch điện tử cho phép kéo thả linh kiện, chỉnh độ sáng ảo để thử đèn.',
      },
      {
        id: 'fc2-7',
        questionId: 2,
        sectionLabel: '2.3. Analog–Digital',
        front: 'Trong phương án kết hợp Analog–Digital, phần vật lí làm gì và vì sao?',
        back: 'HS ghép bộ thẻ kí hiệu trên PHT_1 thành sơ đồ khối, lắp linh kiện thật trên bảng mạch và đánh dấu tiến độ.\nLí do: thẻ rời, linh kiện thật rèn kĩ năng cầm nắm, đấu nối trực tiếp, tăng tương tác nhóm, không phụ thuộc thiết bị số.',
      },
      {
        id: 'fc2-8',
        questionId: 2,
        sectionLabel: '2.3. Analog–Digital',
        front: 'Trong phương án kết hợp Analog–Digital, phần số dùng lúc nào và vì sao?',
        back: 'Trước khi cấp nguồn, HS quét mã QR trên PHT_1 xem ảnh phóng đại chân cảm biến, chạy thử mô phỏng và đối chiếu video hướng dẫn.\nLí do: khắc phục hạn chế kí hiệu nhỏ trên linh kiện thật, kiểm chứng logic mạch an toàn, tránh chập cháy.',
      },
      {
        id: 'fc2-9',
        questionId: 2,
        sectionLabel: '2.3. Sản phẩm & Bảng kiểm',
        front: 'Nêu sản phẩm và 5 tiêu chí bảng kiểm của hoạt động lắp ráp mạch cảm biến ánh sáng.',
        back: 'SP: sơ đồ khối ghép đúng từ bộ thẻ trên PHT_1 và mạch thật hoạt động đúng (đèn sáng khi che cảm biến).\nBảng kiểm: (1) Xong trong 25 phút; (2) Ghép đúng 4 khối (nguồn, cảm biến, điều khiển, tải); (3) Nối đúng 100% VCC, GND & chân tín hiệu; (4) Đèn sáng khi che tối, tắt khi chiếu sáng; (5) Không chạm chập khi cấp nguồn.',
      },
    ],
  },
  {
    id: 3,
    code: 'Câu 3',
    title: 'Thiết bị số trong lớp học',
    shortTitle: 'Thiết bị số (Projector & Camera)',
    defaultStatus: 'not_started',
    sections: [
      {
        id: 'q3-1',
        heading: '3.1. Chức năng cơ bản của Projector và của Camera trong dạy học',
        blocks: [
          { type: 'subheading', text: 'Projector' },
          {
            type: 'list',
            items: [
              'Trình diễn: phóng lớn bài giảng, ảnh, video, sơ đồ cho cả lớp quan sát;',
              'Kết nối: nhận tín hiệu từ máy tính, Camera, học liệu số;',
              'Chia sẻ: hiển thị SP, kết quả thảo luận của HS để lớp nhận xét.',
            ],
          },
          { type: 'subheading', text: 'Camera' },
          {
            type: 'list',
            items: [
              'Phóng đại: làm rõ chi tiết kĩ thuật, linh kiện, thao tác nhỏ khó nhìn từ xa;',
              'Ghi lại: lưu thao tác mẫu của GV, quá trình thực hành và SP của HS;',
              'Trình diễn trực tiếp: truyền hình ảnh động thời gian thực tới máy tính, màn hình, Projector.',
            ],
          },
        ],
      },
      {
        id: 'q3-2',
        heading: '3.2. Phân tích các cách dùng Camera',
        blocks: [
          {
            type: 'list',
            items: [
              'Ghi hình thao tác kĩ thuật: Dùng khi chuẩn bị video hướng dẫn trước giờ học hoặc ghi quá trình thực hành, SP của HS. Lợi ích: Lưu thao tác chuẩn; HS xem lại nhiều lần, tua chậm bước khó, sửa lỗi, làm minh chứng đánh giá.',
              'Phóng đại đối tượng: Dùng khi quan sát chi tiết nhỏ, thông số kĩ thuật, mối nối, mạch điện. Lợi ích: Cả lớp nhìn rõ chi tiết từ chỗ ngồi, nhận diện đúng dấu hiệu kĩ thuật, giảm sai sót.',
              'Thị phạm trực tiếp: Dùng khi GV làm mẫu thao tác mới hoặc HS thao tác tại chỗ cho lớp theo dõi. Lợi ích: Cả lớp quan sát rõ động tác theo thời gian thực; GV vừa làm vừa giải thích, dừng tương tác, tránh HS vây quanh bàn mất an toàn.',
            ],
          },
        ],
      },
      {
        id: 'q3-3',
        heading: '3.3. Vận dụng môn Công nghệ',
        blocks: [
          { type: 'paragraph', label: 'Nội dung', text: 'Lắp đặt mạng điện trong nhà' },
          {
            type: 'paragraph',
            label: 'YCCĐ',
            text: 'Lắp đặt được mạng điện trong nhà theo thiết kế; thực hiện an toàn, vệ sinh lao động.',
          },
          {
            type: 'subheading',
            text: 'Phương án bố trí và sử dụng Camera kết hợp màn hình hoặc Projector',
          },
          {
            type: 'list',
            items: [
              'Vị trí Camera: Gắn giá đỡ cố định đặt chéo trên bàn GV (cách vùng thao tác 40–50 cm), nối máy tính, Projector.',
              'Vị trí màn hình hoặc Projector: Đặt chính diện trên bảng lớp, đủ cao để cả lớp nhìn rõ.',
              'Vị trí GV: Đứng thao tác tại bàn đúng vùng lấy nét Camera, không chắn đường chiếu.',
              'Vị trí HS: Ngồi nhóm 4 HS tại bàn nhìn màn chiếu khi GV thị phạm, rồi thực hành tại chỗ.',
            ],
          },
          {
            type: 'subheading',
            text: 'Yêu cầu cần chú ý về góc quay, khung hình, ánh sáng, âm thanh',
          },
          {
            type: 'list',
            items: [
              'Góc quay: Đặt chéo từ trên xuống 45–60 độ, tránh góc thẳng đứng làm tay GV che mối nối.',
              'Khung hình: Lấy cận cảnh hai tay, kìm, hai đầu dây chiếm 60–70% màn hình, khóa nét cố định.',
              'Ánh sáng: Chiếu sáng đều vùng thao tác, tránh bóng đổ, lóa sáng trên lõi đồng, vỏ dây.',
              'Âm thanh: GV dùng micro cài áo, nói rõ từng bước, dừng hình nhấn mạnh kĩ thuật, an toàn điện.',
            ],
          },
          {
            type: 'subheading',
            text: 'Hoạt động: Thực hành nối thẳng dây dẫn điện lõi một sợi (35 phút)',
          },
          { type: 'subheading', text: 'a. Mục tiêu' },
          {
            type: 'list',
            items: [
              'Lắp đặt được mạng điện trong nhà theo thiết kế (nối được dây dẫn lõi một sợi);',
              'Thực hiện an toàn, vệ sinh lao động.',
            ],
          },
          { type: 'subheading', text: 'b. Nội dung' },
          {
            type: 'paragraph',
            text: 'GV dùng dạy học thực hành theo mẫu và diễn trình:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'GV phổ biến an toàn điện: không cấp nguồn khi thực hành, kiểm tra cách điện kìm, thu gom vụn đồng.',
              'GV thị phạm qua Camera chiếu Projector 4 bước: bóc vỏ, làm sạch lõi, xoắn lõi (4–6 vòng/bên), kiểm tra độ chắc; dừng hình bước xoắn lõi để HS nhận xét.',
              'HS quan sát, thảo luận cặp đôi trên PHT_1, thực hành cá nhân 2 mối nối thẳng; GV soi Camera kiểm tra một số SP.',
            ],
          },
          { type: 'subheading', text: 'c. Sản phẩm' },
          {
            type: 'paragraph',
            text: 'Hai mối nối thẳng dây dẫn lõi một sợi đạt kĩ thuật của mỗi HS và PHT_1.',
          },
          { type: 'subheading', text: 'd. Tổ chức thực hiện' },
          {
            type: 'list',
            items: [
              'B1: Giao NVHT. GV phổ biến an toàn điện, phát dây, kìm, PHT_1, nêu bảng kiểm.',
              'B2: Thực hiện NVHT. GV thị phạm qua Camera; HS quan sát, thực hành như mục nội dung; GV giám sát an toàn.',
              'B3: Báo cáo, thảo luận. Đại diện 2 nhóm soi mối nối dưới Camera để lớp đối chiếu tiêu chí nhận xét.',
              'B4: Kết luận. GV chuẩn hóa kĩ thuật, nhắc thu gom phế liệu, đánh giá SP bằng bảng kiểm.',
            ],
          },
          { type: 'subheading', text: 'e. Bảng kiểm' },
          {
            type: 'list',
            items: [
              'Hoàn thành 2 mối nối thẳng trong 20 phút.',
              'Vỏ cách điện bóc gọn 3–4 cm, không xước, đứt lõi đồng.',
              'Mỗi bên mối nối xoắn khít 4–6 vòng đều nhau.',
              'Tuân thủ 100% quy tắc an toàn điện (không cấp nguồn, thu gom gọn vụn dây).',
            ],
          },
        ],
      },
    ],
    mindMap: {
      id: 'm3',
      label: 'Câu 3. Thiết bị số trong lớp học',
      children: [
        {
          id: 'm3-1',
          label: '3.1. Chức năng cơ bản',
          children: [
            {
              id: 'm3-1-1',
              label: 'Projector (3 chức năng)',
              detail: 'Trình diễn (phóng lớn bài giảng, ảnh, video, sơ đồ); Kết nối (nhận tín hiệu máy tính, Camera, học liệu số); Chia sẻ (hiển thị SP, kết quả thảo luận HS).',
            },
            {
              id: 'm3-1-2',
              label: 'Camera (3 chức năng)',
              detail: 'Phóng đại (chi tiết kĩ thuật, linh kiện, thao tác nhỏ); Ghi lại (thao tác mẫu GV, quá trình & SP HS); Trình diễn trực tiếp (truyền hình ảnh động thời gian thực).',
            },
          ],
        },
        {
          id: 'm3-2',
          label: '3.2. 3 cách dùng Camera',
          children: [
            {
              id: 'm3-2-1',
              label: 'Ghi hình thao tác kĩ thuật',
              detail: 'Khi chuẩn bị video trước giờ hoặc ghi quá trình/SP HS. Lợi ích: lưu thao tác chuẩn, xem lại nhiều lần, tua chậm bước khó, sửa lỗi, làm minh chứng đánh giá.',
            },
            {
              id: 'm3-2-2',
              label: 'Phóng đại đối tượng',
              detail: 'Khi quan sát chi tiết nhỏ, thông số, mối nối, mạch điện. Lợi ích: cả lớp nhìn rõ từ chỗ ngồi, nhận diện đúng dấu hiệu kĩ thuật, giảm sai sót.',
            },
            {
              id: 'm3-2-3',
              label: 'Thị phạm trực tiếp',
              detail: 'Khi GV làm mẫu thao tác mới hoặc HS thao tác tại chỗ. Lợi ích: quan sát thời gian thực, vừa làm vừa giải thích, dừng tương tác, tránh HS vây quanh bàn mất an toàn.',
            },
          ],
        },
        {
          id: 'm3-3',
          label: '3.3. Vận dụng: Nối thẳng dây dẫn lõi một sợi',
          detail: 'Nội dung: Lắp đặt mạng điện trong nhà (35 phút).',
          children: [
            {
              id: 'm3-3-1',
              label: 'Bố trí 4 vị trí',
              detail: 'Camera: giá đỡ cố định đặt chéo bàn GV cách 40–50 cm nối MT/Projector. Màn hình/Projector: chính diện trên bảng, đủ cao. GV: thao tác đúng vùng lấy nét, không chắn đường chiếu. HS: nhóm 4 HS nhìn màn chiếu rồi thực hành tại chỗ.',
            },
            {
              id: 'm3-3-2',
              label: '4 yêu cầu kĩ thuật quay',
              detail: 'Góc quay: chéo trên xuống 45–60° (tránh thẳng đứng che tay). Khung hình: cận cảnh hai tay, kìm, đầu dây 60–70% màn hình, khóa nét cố định. Ánh sáng: đều, tránh bóng đổ & lóa lõi đồng. Âm thanh: micro cài áo, nói rõ từng bước, dừng hình nhấn mạnh.',
            },
            {
              id: 'm3-3-3',
              label: '4 bước thị phạm & tổ chức',
              detail: 'An toàn điện (không cấp nguồn, kiểm tra cách điện kìm, thu gom vụn đồng). Thị phạm 4 bước: bóc vỏ → làm sạch lõi → xoắn lõi (4–6 vòng/bên) → kiểm tra độ chắc. HS thực hành cá nhân 2 mối nối; 2 nhóm soi mối nối dưới Camera nhận xét.',
            },
            {
              id: 'm3-3-4',
              label: 'Bảng kiểm (4 tiêu chí)',
              detail: '2 mối nối trong 20 phút; bóc vỏ gọn 3–4 cm, không xước/đứt lõi; xoắn khít 4–6 vòng đều mỗi bên; tuân thủ 100% an toàn điện (không cấp nguồn, thu gom vụn dây).',
            },
          ],
        },
      ],
    },
    flashcards: [
      {
        id: 'fc3-1',
        questionId: 3,
        sectionLabel: '3.1. Projector',
        front: 'Nêu 3 chức năng cơ bản của Projector trong dạy học.',
        back: '1. Trình diễn: phóng lớn bài giảng, ảnh, video, sơ đồ cho cả lớp quan sát.\n2. Kết nối: nhận tín hiệu từ máy tính, Camera, học liệu số.\n3. Chia sẻ: hiển thị sản phẩm, kết quả thảo luận của HS để lớp nhận xét.',
      },
      {
        id: 'fc3-2',
        questionId: 3,
        sectionLabel: '3.1. Camera',
        front: 'Nêu 3 chức năng cơ bản của Camera trong dạy học.',
        back: '1. Phóng đại: làm rõ chi tiết kĩ thuật, linh kiện, thao tác nhỏ khó nhìn từ xa.\n2. Ghi lại: lưu thao tác mẫu của GV, quá trình thực hành và SP của HS.\n3. Trình diễn trực tiếp: truyền hình ảnh động thời gian thực tới máy tính, màn hình, Projector.',
      },
      {
        id: 'fc3-3',
        questionId: 3,
        sectionLabel: '3.2. Cách dùng Camera',
        front: 'Phân tích cách dùng Camera "Ghi hình thao tác kĩ thuật" (khi nào dùng & lợi ích).',
        back: '• Khi dùng: chuẩn bị video hướng dẫn trước giờ học hoặc ghi quá trình thực hành, SP của HS.\n• Lợi ích: lưu thao tác chuẩn; HS xem lại nhiều lần, tua chậm bước khó, sửa lỗi, làm minh chứng đánh giá.',
      },
      {
        id: 'fc3-4',
        questionId: 3,
        sectionLabel: '3.2. Cách dùng Camera',
        front: 'Phân tích cách dùng Camera "Phóng đại đối tượng" và "Thị phạm trực tiếp".',
        back: '• Phóng đại đối tượng: quan sát chi tiết nhỏ, thông số, mối nối, mạch điện → cả lớp nhìn rõ từ chỗ ngồi, nhận diện đúng dấu hiệu kĩ thuật, giảm sai sót.\n• Thị phạm trực tiếp: GV làm mẫu mới hoặc HS thao tác tại chỗ → quan sát thời gian thực, GV vừa làm vừa giải thích, dừng tương tác, tránh HS vây quanh bàn mất an toàn.',
      },
      {
        id: 'fc3-5',
        questionId: 3,
        sectionLabel: '3.3. Bố trí thiết bị',
        front: 'Nêu phương án bố trí 4 vị trí (Camera, Projector, GV, HS) khi dạy thực hành nối dây dẫn.',
        back: '• Camera: giá đỡ cố định đặt chéo trên bàn GV, cách vùng thao tác 40–50 cm, nối máy tính & Projector.\n• Màn hình/Projector: chính diện trên bảng lớp, đủ cao cho cả lớp thấy rõ.\n• GV: đứng thao tác đúng vùng lấy nét Camera, không chắn đường chiếu.\n• HS: ngồi nhóm 4 HS nhìn màn chiếu khi thị phạm, rồi thực hành tại chỗ.',
      },
      {
        id: 'fc3-6',
        questionId: 3,
        sectionLabel: '3.3. Yêu cầu quay',
        front: 'Nêu 4 yêu cầu kĩ thuật về góc quay, khung hình, ánh sáng, âm thanh khi dùng Camera thị phạm.',
        back: '• Góc quay: chéo từ trên xuống 45–60°, tránh thẳng đứng làm tay che mối nối.\n• Khung hình: cận cảnh hai tay, kìm, hai đầu dây chiếm 60–70% màn hình, khóa nét cố định.\n• Ánh sáng: chiếu đều vùng thao tác, tránh bóng đổ, lóa sáng trên lõi đồng/vỏ dây.\n• Âm thanh: micro cài áo, nói rõ từng bước, dừng hình nhấn mạnh kĩ thuật & an toàn điện.',
      },
      {
        id: 'fc3-7',
        questionId: 3,
        sectionLabel: '3.3. Hoạt động thực hành',
        front: 'GV thị phạm nối thẳng dây dẫn lõi một sợi qua Camera gồm 4 bước nào và phổ biến an toàn gì?',
        back: 'An toàn: không cấp nguồn khi thực hành, kiểm tra cách điện kìm, thu gom vụn đồng.\n4 bước thị phạm: (1) Bóc vỏ → (2) Làm sạch lõi → (3) Xoắn lõi (4–6 vòng/bên) → (4) Kiểm tra độ chắc (dừng hình bước xoắn lõi để HS nhận xét).',
      },
      {
        id: 'fc3-8',
        questionId: 3,
        sectionLabel: '3.3. Sản phẩm & Bảng kiểm',
        front: 'Nêu sản phẩm và 4 tiêu chí bảng kiểm của hoạt động nối thẳng dây dẫn lõi một sợi.',
        back: 'SP: 2 mối nối thẳng dây dẫn lõi một sợi đạt kĩ thuật của mỗi HS và PHT_1.\nBảng kiểm: (1) Xong 2 mối nối trong 20 phút; (2) Bóc vỏ cách điện gọn 3–4 cm, không xước/đứt lõi đồng; (3) Mỗi bên xoắn khít 4–6 vòng đều nhau; (4) Tuân thủ 100% an toàn điện (không cấp nguồn, thu gom gọn vụn dây).',
      },
    ],
  },
  {
    id: 4,
    code: 'Câu 4',
    title: 'Mô phỏng, phòng thí nghiệm ảo, cảm biến và dữ liệu',
    shortTitle: 'Mô phỏng, TN ảo & Cảm biến',
    defaultStatus: 'not_started',
    sections: [
      {
        id: 'q4-1',
        heading: '4.1. Phân biệt và phân tích ưu điểm, hạn chế',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['', 'Bản chất', 'Ví dụ', 'Ưu điểm', 'Hạn chế'],
              rows: [
                [
                  'Mô phỏng',
                  'Mô hình hóa hệ thống trên môi trường số để thay đổi biến số, quan sát kết quả.',
                  'Thay đổi điện trở, quan sát dòng điện.',
                  'Thử nhanh nhiều kịch bản; quan sát quá trình khó thấy; khảo sát tình huống nguy hiểm, tốn kém an toàn.',
                  'Phụ thuộc giả định mô hình (giản lược ma sát, sai số, môi trường); HS dễ thao tác mà không hiểu; không thay thế thao tác thật; không phải bằng chứng thực nghiệm.',
                ],
                [
                  'Thí nghiệm ảo',
                  'Môi trường số tái hiện dụng cụ để HS thực hiện quy trình thí nghiệm (chọn, bố trí, đo, ghi).',
                  'Chọn nguồn, biến trở, ampe kế, vôn kế ảo, lắp mạch, đo dòng điện.',
                  'Luyện quy trình điều tra, thao tác số an toàn; dữ liệu ổn định, không hỏng thiết bị thật.',
                  'Không tái hiện đầy đủ trải nghiệm vật lí, cầm nắm, đấu nối, sai số, an toàn thiết bị thật.',
                ],
                [
                  'Học tập dựa trên cảm biến/dữ liệu',
                  'Gắn cảm biến lên hệ thống thật để đo đại lượng, thu thập dữ liệu hiển thị bảng, đồ thị để phân tích.',
                  'Dùng cảm biến dòng điện, điện áp đo mạch thật.',
                  'Gắn hệ thống thật với dữ liệu thực nghiệm khách quan; hiển thị bảng, đồ thị tìm xu hướng, chứng minh bằng chứng.',
                  'Đòi hỏi thiết bị thật, cảm biến, bộ thu thập dữ liệu chi phí cao; cần hiệu chuẩn, an toàn.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'q4-2',
        heading: '4.2. Nội dung: Linh kiện điện tử',
        blocks: [
          { type: 'subheading', text: 'Yêu cầu cần đạt (YCCĐ)' },
          {
            type: 'list',
            items: [
              'Trình bày được cấu trúc chung, thành phần, chức năng các bộ phận chính trên mạch điện;',
              'Nhận biết, đọc số liệu kĩ thuật, kiểm tra được linh kiện điện tử phổ biến.',
            ],
          },
          {
            type: 'paragraph',
            label: 'Lựa chọn phương án',
            text: 'Kết hợp thí nghiệm thật với mô phỏng.',
          },
          { type: 'subheading', text: 'Lí do lựa chọn (4 lí do)' },
          {
            type: 'list',
            items: [
              'An toàn: Dùng nguồn một chiều 6V, thử mô phỏng trước khi cấp nguồn thật tránh đấu nhầm, đoản mạch, mất an toàn điện.',
              'Thiết bị: Khắc phục thiếu điện trở nhiều trị số, đồng hồ đo; HS rèn đấu nối, đo thật và mở rộng biến số mô phỏng.',
              'Thời gian: Đo 3 điện trở mẫu mạch thật, thay đổi nhanh nhiều trị số mô phỏng trong vài phút, kịp một tiết.',
              'Độ tin cậy dữ liệu: Số liệu mô phỏng lí tưởng làm rõ quy luật tỉ lệ nghịch; số liệu đo thật phản ánh sai số dụng cụ để đối chiếu thực tiễn.',
            ],
          },
          {
            type: 'subheading',
            text: 'Hoạt động: Khảo sát quan hệ giữa R và I trong mạch một chiều',
          },
          { type: 'subheading', text: 'a. Mục tiêu' },
          {
            type: 'list',
            items: [
              'Trình bày được cấu trúc chung, thành phần, chức năng các bộ phận chính trên mạch điện;',
              'Nhận biết, đọc số liệu kĩ thuật, kiểm tra được điện trở.',
            ],
          },
          { type: 'subheading', text: 'b. Nội dung' },
          {
            type: 'paragraph',
            text: 'GV dùng dạy học thực hành, trực quan, thảo luận nhóm nhỏ (4 HS/nhóm), chia sẻ cặp đôi:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'NVHT (Phiếu học tập): Lắp mạch một chiều (nguồn U=6V, khóa K, ampe kế nối tiếp, vôn kế song song R); đo I khi thay đổi R trên mạch thật, mô phỏng; ghi bảng, rút quy luật, đối chiếu định luật Ôm.',
              'Thu thập dữ liệu: Giữ không đổi U=6V (kiểm tra vôn kế); đo R (Ω), I (A). Nhóm đọc vạch màu, lắp 3 điện trở thật (10Ω, 20Ω, 30Ω), thử mô phỏng trước khi đóng khóa K đo I thật; đo mở rộng (40Ω, 60Ω, 100Ω) trên mô phỏng, ghi bảng 6 lần đo vào Phiếu học tập (cột: Lần đo, R, I thật, I mô phỏng, I.R).',
              'Phân tích kết quả: Cặp đôi nhận xét quy luật (U không đổi, R tăng bao nhiêu lần thì I giảm bấy nhiêu lần, I tỉ lệ nghịch R), đối chiếu I = U/R, giải thích sai số đo thật do điện trở dây nối, đồng hồ đo.',
            ],
          },
          { type: 'subheading', text: 'c. Sản phẩm' },
          {
            type: 'paragraph',
            text: 'Mạch thật lắp đúng, an toàn; Phiếu học tập đủ bảng 6 lần đo, kết luận quy luật đối chiếu định luật Ôm.',
          },
          { type: 'subheading', text: 'd. Tổ chức thực hiện' },
          {
            type: 'list',
            items: [
              'B1: Giao NVHT. GV chia nhóm 4 HS, nêu an toàn điện, phát dụng cụ, Phiếu học tập, mở mô phỏng, nêu bảng kiểm.',
              'B2: Thực hiện NVHT. HS thu thập, phân tích dữ liệu như mục nội dung; GV kiểm tra mạch trước khi cấp nguồn.',
              'B3: Báo cáo, thảo luận. Đại diện 2 nhóm trình bày bảng số liệu, giải thích sai lệch đo thật với mô phỏng; lớp nhận xét.',
              'B4: Kết luận, nhận định. GV chuẩn hóa quan hệ I và R, đánh giá SP bằng bảng kiểm.',
            ],
          },
          { type: 'subheading', text: 'e. Bảng kiểm' },
          {
            type: 'list',
            items: [
              'Hoàn thành lắp mạch, đo dữ liệu, nộp Phiếu học tập đúng thời gian.',
              'Mắc ampe kế nối tiếp, vôn kế song song R, không đoản mạch.',
              'Giữ cố định U = 6V, ghi đủ 6 cặp (R, I) vào Phiếu học tập.',
              'Nêu đúng quy luật I tỉ lệ nghịch R, đối chiếu I = U/R.',
              'Giải thích được sai lệch nhỏ giữa số liệu đo thật và mô phỏng.',
            ],
          },
        ],
      },
    ],
    mindMap: {
      id: 'm4',
      label: 'Câu 4. Mô phỏng, TN ảo, cảm biến & dữ liệu',
      children: [
        {
          id: 'm4-1',
          label: '4.1. Phân biệt 3 hình thức',
          children: [
            {
              id: 'm4-1-1',
              label: 'Mô phỏng',
              detail: 'Bản chất: mô hình hóa hệ thống trên môi trường số để đổi biến số, xem kết quả (VD: đổi R xem I). Ưu: thử nhanh nhiều kịch bản, thấy quá trình khó thấy, an toàn. Hạn chế: phụ thuộc giả định mô hình, dễ thao tác không hiểu, không thay thế vật thật/bằng chứng thực nghiệm.',
            },
            {
              id: 'm4-1-2',
              label: 'Thí nghiệm ảo',
              detail: 'Bản chất: tái hiện dụng cụ số để thực hiện quy trình TN (chọn, bố trí, đo, ghi). VD: lắp nguồn, biến trở, ampe kế, vôn kế ảo. Ưu: luyện quy trình điều tra an toàn, dữ liệu ổn định, không hỏng thiết bị. Hạn chế: thiếu trải nghiệm vật lí, cầm nắm, sai số, an toàn thật.',
            },
            {
              id: 'm4-1-3',
              label: 'Cảm biến / dữ liệu',
              detail: 'Bản chất: gắn cảm biến lên hệ thống thật đo đại lượng, hiển thị bảng/đồ thị phân tích. VD: cảm biến I, U đo mạch thật. Ưu: gắn hệ thống thật với dữ liệu thực nghiệm khách quan, tìm xu hướng & bằng chứng. Hạn chế: chi phí cao, cần hiệu chuẩn và an toàn.',
            },
          ],
        },
        {
          id: 'm4-2',
          label: '4.2. Vận dụng: Linh kiện điện tử',
          detail: 'Phương án: Kết hợp thí nghiệm thật với mô phỏng (Khảo sát quan hệ R và I).',
          children: [
            {
              id: 'm4-2-1',
              label: '4 lí do kết hợp',
              detail: 'An toàn (nguồn 6V, thử mô phỏng trước tránh đoản mạch); Thiết bị (khắc phục thiếu nhiều R & đồng hồ); Thời gian (đo 3 R thật + mở rộng mô phỏng kịp 1 tiết); Độ tin cậy (mô phỏng rõ quy luật lí tưởng, đo thật có sai số thực tiễn).',
            },
            {
              id: 'm4-2-2',
              label: 'Quy trình thu thập & phân tích',
              detail: 'Mạch 1 chiều U=6V không đổi, khóa K, ampe kế nối tiếp, vôn kế song song R. Đo 3 R thật (10Ω, 20Ω, 30Ω) sau khi thử mô phỏng + đo mở rộng 3 R mô phỏng (40Ω, 60Ω, 100Ω). Bảng 6 lần đo (Lần đo, R, I thật, I mô phỏng, I.R). Rút quy luật I tỉ lệ nghịch R (I = U/R) & giải thích sai số dây nối, đồng hồ.',
            },
            {
              id: 'm4-2-3',
              label: 'Bảng kiểm (5 tiêu chí)',
              detail: 'Hoàn thành đúng thời gian; mắc đúng ampe kế nối tiếp, vôn kế song song R, không đoản mạch; giữ cố định U=6V & ghi đủ 6 cặp (R,I); nêu đúng I tỉ lệ nghịch R (I=U/R); giải thích được sai lệch đo thật với mô phỏng.',
            },
          ],
        },
      ],
    },
    flashcards: [
      {
        id: 'fc4-1',
        questionId: 4,
        sectionLabel: '4.1. Mô phỏng',
        front: 'Nêu bản chất, ví dụ, ưu điểm và hạn chế của Mô phỏng.',
        back: '• Bản chất: mô hình hóa hệ thống trên môi trường số để thay đổi biến số, quan sát kết quả (VD: đổi điện trở, quan sát dòng điện).\n• Ưu: thử nhanh nhiều kịch bản, quan sát quá trình khó thấy, khảo sát tình huống nguy hiểm/tốn kém an toàn.\n• Hạn chế: phụ thuộc giả định mô hình (giản lược ma sát, sai số, môi trường); HS dễ thao tác mà không hiểu; không thay thế thao tác thật; không phải bằng chứng thực nghiệm.',
      },
      {
        id: 'fc4-2',
        questionId: 4,
        sectionLabel: '4.1. Thí nghiệm ảo',
        front: 'Nêu bản chất, ví dụ, ưu điểm và hạn chế của Thí nghiệm ảo.',
        back: '• Bản chất: môi trường số tái hiện dụng cụ để HS thực hiện quy trình thí nghiệm (chọn, bố trí, đo, ghi). VD: chọn nguồn, biến trở, ampe kế, vôn kế ảo, lắp mạch, đo dòng điện.\n• Ưu: luyện quy trình điều tra, thao tác số an toàn; dữ liệu ổn định, không hỏng thiết bị thật.\n• Hạn chế: không tái hiện đầy đủ trải nghiệm vật lí, cầm nắm, đấu nối, sai số, an toàn thiết bị thật.',
      },
      {
        id: 'fc4-3',
        questionId: 4,
        sectionLabel: '4.1. Cảm biến/dữ liệu',
        front: 'Nêu bản chất, ví dụ, ưu điểm và hạn chế của Học tập dựa trên cảm biến/dữ liệu.',
        back: '• Bản chất: gắn cảm biến lên hệ thống thật để đo đại lượng, thu thập dữ liệu hiển thị bảng, đồ thị để phân tích (VD: cảm biến dòng điện, điện áp đo mạch thật).\n• Ưu: gắn hệ thống thật với dữ liệu thực nghiệm khách quan; hiển thị bảng, đồ thị tìm xu hướng, chứng minh bằng chứng.\n• Hạn chế: đòi hỏi thiết bị thật, cảm biến, bộ thu thập dữ liệu chi phí cao; cần hiệu chuẩn, an toàn.',
      },
      {
        id: 'fc4-4',
        questionId: 4,
        sectionLabel: '4.2. Lí do kết hợp',
        front: 'Trong bài Linh kiện điện tử, vì sao chọn phương án "Kết hợp thí nghiệm thật với mô phỏng"? (4 lí do)',
        back: '1. An toàn: nguồn 6V, thử mô phỏng trước khi cấp nguồn thật tránh đấu nhầm, đoản mạch.\n2. Thiết bị: khắc phục thiếu điện trở nhiều trị số, đồng hồ đo; vừa rèn đo thật vừa mở rộng biến số mô phỏng.\n3. Thời gian: đo 3 điện trở mẫu thật + đổi nhanh nhiều trị số mô phỏng trong vài phút, kịp 1 tiết.\n4. Độ tin cậy dữ liệu: mô phỏng lí tưởng làm rõ quy luật tỉ lệ nghịch; đo thật phản ánh sai số dụng cụ để đối chiếu thực tiễn.',
      },
      {
        id: 'fc4-5',
        questionId: 4,
        sectionLabel: '4.2. Mạch & Trị số đo',
        front: 'Nêu sơ đồ mạch và 6 trị số điện trở được dùng trong hoạt động khảo sát quan hệ R và I.',
        back: '• Mạch một chiều: nguồn U = 6V không đổi, khóa K, ampe kế mắc nối tiếp, vôn kế mắc song song với R.\n• 3 điện trở thật (đọc vạch màu, thử mô phỏng trước khi đóng K): 10Ω, 20Ω, 30Ω.\n• 3 điện trở mở rộng trên mô phỏng: 40Ω, 60Ω, 100Ω.\n• Bảng 6 lần đo gồm các cột: Lần đo, R, I thật, I mô phỏng, I.R.',
      },
      {
        id: 'fc4-6',
        questionId: 4,
        sectionLabel: '4.2. Phân tích kết quả',
        front: 'HS rút ra quy luật gì và giải thích sai số đo thật như thế nào trong bài khảo sát R và I?',
        back: '• Quy luật: khi U không đổi, R tăng bao nhiêu lần thì I giảm bấy nhiêu lần (I tỉ lệ nghịch với R), đối chiếu định luật Ôm I = U/R.\n• Giải thích sai số đo thật: do điện trở dây nối và đồng hồ đo.',
      },
      {
        id: 'fc4-7',
        questionId: 4,
        sectionLabel: '4.2. Tổ chức & Bảng kiểm',
        front: 'Nêu 5 tiêu chí bảng kiểm của hoạt động khảo sát quan hệ giữa R và I.',
        back: '1. Hoàn thành lắp mạch, đo dữ liệu, nộp Phiếu học tập đúng thời gian.\n2. Mắc ampe kế nối tiếp, vôn kế song song R, không đoản mạch.\n3. Giữ cố định U = 6V, ghi đủ 6 cặp (R, I) vào Phiếu học tập.\n4. Nêu đúng quy luật I tỉ lệ nghịch R, đối chiếu I = U/R.\n5. Giải thích được sai lệch nhỏ giữa số liệu đo thật và mô phỏng.',
      },
      {
        id: 'fc4-8',
        questionId: 4,
        sectionLabel: '4.2. YCCĐ',
        front: 'Nêu YCCĐ của nội dung Linh kiện điện tử trong Câu 4.',
        back: '1. Trình bày được cấu trúc chung, thành phần, chức năng các bộ phận chính trên mạch điện.\n2. Nhận biết, đọc số liệu kĩ thuật, kiểm tra được linh kiện điện tử phổ biến (điện trở).',
      },
    ],
  },
  {
    id: 5,
    code: 'Câu 5',
    title: 'Trí tuệ nhân tạo tạo sinh như một phương tiện dạy học',
    shortTitle: 'AI tạo sinh trong dạy học',
    defaultStatus: 'not_started',
    sections: [
      {
        id: 'q5-1',
        heading: '5.1. Khả năng ứng dụng của AI tạo sinh trong dạy học',
        blocks: [
          {
            type: 'list',
            items: [
              'Thiết kế dạy học: Soạn giáo án, câu hỏi, tình huống thực tiễn, bảng kiểm.',
              'Tạo học liệu số: Tạo văn bản hướng dẫn, hình ảnh, video, app mô phỏng.',
              'Hỗ trợ HS tự học: Giải thích khái niệm, gợi ý NVHT, phản hồi 24/7.',
              'Cá nhân hóa: Điều chỉnh tốc độ, độ khó nội dung theo từng HS.',
            ],
          },
        ],
      },
      {
        id: 'q5-2',
        heading: '5.2. Hạn chế, rủi ro khi sử dụng',
        blocks: [
          {
            type: 'list',
            items: [
              'Ảo giác AI: Tạo thông tin, thông số sai nhưng diễn đạt thuyết phục.',
              'Phụ thuộc công nghệ: HS nhờ AI giải hộ bài tập, giảm tư duy phản biện.',
              'Định kiến nội dung: Phản ánh định kiến văn hóa, tiêu chuẩn kĩ thuật chưa chuẩn.',
              'An toàn, bản quyền: Đề xuất thao tác thiếu an toàn; vi phạm bản quyền dữ liệu.',
            ],
          },
        ],
      },
      {
        id: 'q5-3',
        heading: '5.3. Yêu cầu kiểm chứng tính chính xác của nội dung do AI tạo ra',
        blocks: [
          {
            type: 'list',
            items: [
              'AI không hiểu bản chất tri thức nên phải đối chiếu nội dung với chương trình, sách giáo khoa, quy chuẩn kĩ thuật.',
              'Kiểm tra thuật ngữ, công thức, sơ đồ, nguyên lí và an toàn kĩ thuật trước khi dùng.',
            ],
          },
        ],
      },
      {
        id: 'q5-4',
        heading: '5.4. Yêu cầu bảo vệ dữ liệu cá nhân',
        blocks: [
          {
            type: 'list',
            items: [
              'Không nhập thông tin định danh cá nhân (họ tên, lớp, điểm, ảnh) hoặc dữ liệu nhạy cảm của HS, GV, nhà trường lên AI công cộng.',
              'Ẩn danh hóa dữ liệu, tắt lưu lịch sử huấn luyện để tránh rò rỉ thông tin.',
            ],
          },
        ],
      },
      {
        id: 'q5-5',
        heading: '5.5. Vai trò kiểm soát, định hướng của GV',
        blocks: [
          {
            type: 'list',
            items: [
              'Thẩm định học liệu, chuẩn hóa tri thức và điều chỉnh kịp thời các ngộ nhận của HS xuất phát từ AI.',
              'Hướng dẫn để HS biết cần học gì, học như thế nào và sử dụng AI đúng cách để tìm kiếm thông tin.',
              'Thiết kế và tổ chức các hoạt động, tình huống và trải nghiệm giúp HS vận dụng kiến thức vào thực tiễn.',
              'Rèn luyện tư duy phản biện, sáng tạo, khả năng giải quyết vấn đề của HS qua các tình huống, câu hỏi gợi mở, thay vì để HS phụ thuộc vào câu trả lời của AI.',
              'Đánh giá năng lực, quá trình học tập và sự tiến bộ thực chất của HS.',
              'Bồi dưỡng đạo đức, trách nhiệm, cảm xúc, kỹ năng giao tiếp và các giá trị sống mà AI không thể thay thế hoàn toàn.',
            ],
          },
        ],
      },
      {
        id: 'q5-6',
        heading: '5.6. Nội dung: Hệ thống điện trong gia đình',
        blocks: [
          { type: 'subheading', text: 'Yêu cầu cần đạt (YCCĐ)' },
          {
            type: 'list',
            items: [
              'Vẽ được sơ đồ nguyên lí và sơ đồ lắp đặt của hệ thống điện trong gia đình;',
              'Xác định thông số kĩ thuật cho thiết bị đóng cắt, bảo vệ, truyền dẫn điện.',
            ],
          },
          {
            type: 'paragraph',
            label: 'Chức năng chính của webapp',
            text: 'Kéo thả khí cụ điện (aptomat, công tắc, đèn, ổ cắm), nối dây hai sơ đồ, mô phỏng đóng cắt, báo ngắn mạch.',
          },
          {
            type: 'subheading',
            text: 'Đề xuất quy trình dùng AI để thiết kế học liệu và hoạt động học tập',
          },
          {
            type: 'list',
            items: [
              'Yêu cầu đầu vào: GV nhập ngữ cảnh Công nghệ 12, yêu cầu cần đạt, an toàn điện (công tắc trên dây pha) và tính năng webapp để AI tạo tình huống mạch điện kèm PHT_1.',
              'SP AI tạo ra: Tình huống mạch điện (1 aptomat bảo vệ 1 ổ cắm, 1 đèn công tắc hai cực) kèm PHT_1 gồm bảng thông số, khung vẽ sơ đồ.',
              'Cách GV kiểm tra: Đối chiếu thuật ngữ, kí hiệu với chương trình, yêu cầu cần đạt; rà soát an toàn điện (aptomat đầu nguồn, công tắc ngắt dây pha); chạy thử mạch trên webapp.',
              'Cách HS dùng SP để thực hiện NVHT: Nhóm HS đọc tình huống trên PHT_1, vẽ nháp hai sơ đồ; nối dây trên webapp chạy thử và hoàn thiện PHT_1.',
            ],
          },
          {
            type: 'subheading',
            text: 'Hoạt động: Thiết kế sơ đồ hệ thống điện trong gia đình (35 phút)',
          },
          { type: 'subheading', text: 'a. Mục tiêu' },
          {
            type: 'list',
            items: [
              'Vẽ được sơ đồ nguyên lí và sơ đồ lắp đặt của hệ thống điện trong gia đình;',
              'Xác định thông số kĩ thuật cho thiết bị đóng cắt, bảo vệ, truyền dẫn điện.',
            ],
          },
          { type: 'subheading', text: 'b. Nội dung' },
          {
            type: 'paragraph',
            text: 'GV dùng dạy học bằng tình huống, trực quan, thảo luận nhóm nhỏ (4 HS), chia sẻ cặp đôi:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'GV phát PHT_1 (tình huống AI tạo); cá nhân HS xác định thiết bị, dây pha, dây trung tính rồi nhóm vẽ hai sơ đồ ra giấy.',
              'Nhóm mở webapp, kéo thả thiết bị, nối dây theo sơ đồ, đóng cắt aptomat, công tắc kiểm tra hoạt động, sửa lỗi nếu báo ngắn mạch.',
              'Cặp đôi đối chiếu mô phỏng với sách giáo khoa (kiểm chứng gợi ý AI nếu tra cứu) để hoàn thiện PHT_1.',
            ],
          },
          { type: 'subheading', text: 'c. Sản phẩm' },
          {
            type: 'paragraph',
            text: 'Hai sơ đồ vẽ đúng trên giấy, mô phỏng chạy đúng trên webapp; PHT_1 đủ thông số thiết bị.',
          },
          { type: 'subheading', text: 'd. Tổ chức thực hiện' },
          {
            type: 'list',
            items: [
              'B1: Giao NVHT. GV chia nhóm 4 HS, phát PHT_1, mở webapp, nêu bảng kiểm.',
              'B2: Thực hiện NVHT. HS thảo luận, vẽ sơ đồ, chạy mô phỏng như mục nội dung; GV hỗ trợ.',
              'B3: Báo cáo, thảo luận. Đại diện 2 nhóm chiếu webapp, giải thích cách mắc thiết bị bảo vệ; lớp phản biện.',
              'B4: Kết luận. GV chuẩn hóa quy tắc vẽ hai sơ đồ, đánh giá SP bằng bảng kiểm.',
            ],
          },
          { type: 'subheading', text: 'e. Bảng kiểm' },
          {
            type: 'list',
            items: [
              'Hoàn thành hai sơ đồ, chạy mô phỏng, nộp PHT_1 trong 22 phút.',
              'Vẽ đúng kí hiệu, vị trí aptomat, công tắc mắc trên dây pha ở hai sơ đồ.',
              'Mạch mô phỏng trên webapp bật tắt đèn đúng, ổ cắm có điện, không ngắn mạch.',
              'Chọn đúng thông số aptomat, dây dẫn, đối chiếu sách giáo khoa (không sao chép máy móc từ AI).',
            ],
          },
        ],
      },
    ],
    mindMap: {
      id: 'm5',
      label: 'Câu 5. AI tạo sinh như một PTDH',
      children: [
        {
          id: 'm5-1',
          label: '5.1. 4 khả năng ứng dụng',
          children: [
            { id: 'm5-1-1', label: 'Thiết kế dạy học', detail: 'Soạn giáo án, câu hỏi, tình huống thực tiễn, bảng kiểm.' },
            { id: 'm5-1-2', label: 'Tạo học liệu số', detail: 'Văn bản hướng dẫn, hình ảnh, video, app mô phỏng.' },
            { id: 'm5-1-3', label: 'Hỗ trợ HS tự học', detail: 'Giải thích khái niệm, gợi ý NVHT, phản hồi 24/7.' },
            { id: 'm5-1-4', label: 'Cá nhân hóa', detail: 'Điều chỉnh tốc độ, độ khó nội dung theo từng HS.' },
          ],
        },
        {
          id: 'm5-2',
          label: '5.2. 4 hạn chế & rủi ro',
          children: [
            { id: 'm5-2-1', label: 'Ảo giác AI', detail: 'Tạo thông tin, thông số sai nhưng diễn đạt thuyết phục.' },
            { id: 'm5-2-2', label: 'Phụ thuộc công nghệ', detail: 'HS nhờ AI giải hộ, giảm tư duy phản biện.' },
            { id: 'm5-2-3', label: 'Định kiến nội dung', detail: 'Phản ánh định kiến văn hóa, tiêu chuẩn kĩ thuật chưa chuẩn.' },
            { id: 'm5-2-4', label: 'An toàn & bản quyền', detail: 'Đề xuất thao tác thiếu an toàn; vi phạm bản quyền dữ liệu.' },
          ],
        },
        {
          id: 'm5-3',
          label: '5.3 & 5.4. Kiểm chứng & Bảo vệ dữ liệu',
          children: [
            {
              id: 'm5-3-1',
              label: 'Kiểm chứng chính xác',
              detail: 'AI không hiểu bản chất tri thức → đối chiếu chương trình, SGK, quy chuẩn kĩ thuật; kiểm tra thuật ngữ, công thức, sơ đồ, nguyên lí và an toàn kĩ thuật.',
            },
            {
              id: 'm5-3-2',
              label: 'Bảo vệ dữ liệu cá nhân',
              detail: 'Không nhập thông tin định danh (họ tên, lớp, điểm, ảnh) hay dữ liệu nhạy cảm lên AI công cộng; ẩn danh hóa, tắt lưu lịch sử huấn luyện.',
            },
          ],
        },
        {
          id: 'm5-4',
          label: '5.5. Vai trò kiểm soát, định hướng của GV (6 ý)',
          detail: '(1) Thẩm định học liệu, chuẩn hóa tri thức, sửa ngộ nhận; (2) Hướng dẫn học gì, thế nào, dùng AI đúng cách; (3) Thiết kế hoạt động vận dụng thực tiễn; (4) Rèn tư duy phản biện, sáng tạo, GQVĐ; (5) Đánh giá năng lực & tiến bộ thực chất; (6) Bồi dưỡng đạo đức, trách nhiệm, cảm xúc, giao tiếp, giá trị sống.',
        },
        {
          id: 'm5-5',
          label: '5.6. Vận dụng: Hệ thống điện gia đình',
          children: [
            {
              id: 'm5-5-1',
              label: 'Webapp & Quy trình AI (4 bước)',
              detail: 'Webapp: kéo thả aptomat, công tắc, đèn, ổ cắm; nối dây 2 sơ đồ; mô phỏng đóng cắt, báo ngắn mạch. Quy trình: Đầu vào (CN12, YCCĐ, công tắc dây pha) → SP AI (1 aptomat bảo vệ 1 ổ cắm, 1 đèn CT 2 cực + PHT_1) → GV kiểm tra (SGK, an toàn, chạy thử) → HS vẽ nháp, nối trên webapp, hoàn thiện PHT_1.',
            },
            {
              id: 'm5-5-2',
              label: 'Hoạt động (35p) & Bảng kiểm',
              detail: 'Nhóm 4 HS vẽ giấy → chạy webapp sửa ngắn mạch → cặp đôi đối chiếu SGK. Bảng kiểm: xong 22 phút; đúng kí hiệu, aptomat/công tắc trên dây pha; mạch chạy đúng không ngắn mạch; chọn đúng thông số đối chiếu SGK (không chép máy móc AI).',
            },
          ],
        },
      ],
    },
    flashcards: [
      {
        id: 'fc5-1',
        questionId: 5,
        sectionLabel: '5.1. Ứng dụng AI',
        front: 'Nêu 4 khả năng ứng dụng của AI tạo sinh trong dạy học.',
        back: '1. Thiết kế dạy học: soạn giáo án, câu hỏi, tình huống thực tiễn, bảng kiểm.\n2. Tạo học liệu số: văn bản hướng dẫn, hình ảnh, video, app mô phỏng.\n3. Hỗ trợ HS tự học: giải thích khái niệm, gợi ý NVHT, phản hồi 24/7.\n4. Cá nhân hóa: điều chỉnh tốc độ, độ khó nội dung theo từng HS.',
      },
      {
        id: 'fc5-2',
        questionId: 5,
        sectionLabel: '5.2. Hạn chế & rủi ro',
        front: 'Nêu 4 hạn chế, rủi ro khi sử dụng AI tạo sinh trong dạy học.',
        back: '1. Ảo giác AI: tạo thông tin, thông số sai nhưng diễn đạt thuyết phục.\n2. Phụ thuộc công nghệ: HS nhờ AI giải hộ bài tập, giảm tư duy phản biện.\n3. Định kiến nội dung: phản ánh định kiến văn hóa, tiêu chuẩn kĩ thuật chưa chuẩn.\n4. An toàn, bản quyền: đề xuất thao tác thiếu an toàn; vi phạm bản quyền dữ liệu.',
      },
      {
        id: 'fc5-3',
        questionId: 5,
        sectionLabel: '5.3. Kiểm chứng',
        front: 'Yêu cầu kiểm chứng tính chính xác của nội dung do AI tạo ra gồm những gì?',
        back: '• AI không hiểu bản chất tri thức nên phải đối chiếu nội dung với chương trình, sách giáo khoa, quy chuẩn kĩ thuật.\n• Kiểm tra thuật ngữ, công thức, sơ đồ, nguyên lí và an toàn kĩ thuật trước khi dùng.',
      },
      {
        id: 'fc5-4',
        questionId: 5,
        sectionLabel: '5.4. Bảo vệ dữ liệu',
        front: 'Yêu cầu bảo vệ dữ liệu cá nhân khi sử dụng AI tạo sinh là gì?',
        back: '• Không nhập thông tin định danh cá nhân (họ tên, lớp, điểm, ảnh) hoặc dữ liệu nhạy cảm của HS, GV, nhà trường lên AI công cộng.\n• Ẩn danh hóa dữ liệu, tắt lưu lịch sử huấn luyện để tránh rò rỉ thông tin.',
      },
      {
        id: 'fc5-5',
        questionId: 5,
        sectionLabel: '5.5. Vai trò của GV',
        front: 'Trình bày 6 vai trò kiểm soát, định hướng của GV khi sử dụng AI trong dạy học.',
        back: '1. Thẩm định học liệu, chuẩn hóa tri thức, điều chỉnh kịp thời ngộ nhận của HS từ AI.\n2. Hướng dẫn HS biết học gì, học như thế nào, dùng AI đúng cách.\n3. Thiết kế, tổ chức hoạt động, tình huống, trải nghiệm vận dụng thực tiễn.\n4. Rèn tư duy phản biện, sáng tạo, giải quyết vấn đề qua câu hỏi gợi mở.\n5. Đánh giá năng lực, quá trình học tập và sự tiến bộ thực chất.\n6. Bồi dưỡng đạo đức, trách nhiệm, cảm xúc, giao tiếp, giá trị sống mà AI không thay thế được.',
      },
      {
        id: 'fc5-6',
        questionId: 5,
        sectionLabel: '5.6. Chức năng webapp',
        front: 'Nêu YCCĐ và chức năng chính của webapp trong bài Hệ thống điện trong gia đình.',
        back: '• YCCĐ: vẽ sơ đồ nguyên lí & lắp đặt hệ thống điện gia đình; xác định thông số kĩ thuật thiết bị đóng cắt, bảo vệ, truyền dẫn.\n• Webapp: kéo thả khí cụ điện (aptomat, công tắc, đèn, ổ cắm), nối dây hai sơ đồ, mô phỏng đóng cắt, báo ngắn mạch.',
      },
      {
        id: 'fc5-7',
        questionId: 5,
        sectionLabel: '5.6. Quy trình dùng AI',
        front: 'Nêu 4 khâu trong quy trình dùng AI thiết kế học liệu và hoạt động cho bài Hệ thống điện gia đình.',
        back: '1. Yêu cầu đầu vào: nhập ngữ cảnh CN12, YCCĐ, an toàn điện (công tắc trên dây pha), tính năng webapp.\n2. SP AI tạo ra: tình huống mạch (1 aptomat bảo vệ 1 ổ cắm, 1 đèn công tắc 2 cực) + PHT_1 (bảng thông số, khung vẽ).\n3. Cách GV kiểm tra: đối chiếu thuật ngữ, kí hiệu với CT/YCCĐ; rà soát an toàn (aptomat đầu nguồn, công tắc ngắt dây pha); chạy thử trên webapp.\n4. Cách HS dùng SP: đọc tình huống PHT_1, vẽ nháp 2 sơ đồ, nối dây trên webapp chạy thử và hoàn thiện PHT_1.',
      },
      {
        id: 'fc5-8',
        questionId: 5,
        sectionLabel: '5.6. Bảng kiểm',
        front: 'Nêu 4 tiêu chí bảng kiểm của hoạt động thiết kế sơ đồ hệ thống điện trong gia đình.',
        back: '1. Hoàn thành 2 sơ đồ, chạy mô phỏng, nộp PHT_1 trong 22 phút.\n2. Vẽ đúng kí hiệu, vị trí aptomat, công tắc mắc trên dây pha ở cả hai sơ đồ.\n3. Mạch mô phỏng trên webapp bật tắt đèn đúng, ổ cắm có điện, không ngắn mạch.\n4. Chọn đúng thông số aptomat, dây dẫn, đối chiếu SGK (không sao chép máy móc từ AI).',
      },
    ],
  },
  {
    id: 6,
    code: 'Câu 6',
    title: 'Tích hợp PTDH trong môn Công nghệ',
    shortTitle: 'Tích hợp PTDH Công nghệ',
    defaultStatus: 'not_started',
    sections: [
      {
        id: 'q6-1',
        heading: '6.1. Nguyên tắc tích hợp PTDH trong thiết kế một bài học',
        blocks: [
          {
            type: 'list',
            items: [
              'Tiếp cận hệ thống: Chọn PT từ mục tiêu (yêu cầu cần đạt), nội dung, NVHT và phương pháp, kĩ thuật dạy học thành chỉnh thể thống nhất.',
              'Phù hợp mục tiêu, nội dung: Phương tiện là nguồn tri thức, giải quyết vấn đề sư phạm (trực quan hóa cấu trúc, mô phỏng quá trình khó thấy, rèn thao tác), khớp đặc điểm bài.',
              'Phối hợp phương pháp, kĩ thuật, hoạt động học: Gắn PT với phương pháp, kĩ thuật tích cực để HS chủ động quan sát, tư duy, thao tác, tránh trình chiếu thụ động.',
              'Phối hợp đa dạng, nguyên tắc 3Đ: Kết hợp hài hòa PT truyền thống với số theo chức năng sư phạm; dùng đúng lúc, đúng chỗ, đúng cường độ.',
              'Gắn kiểm tra, đánh giá: Phương tiện hỗ trợ tạo SP học tập cụ thể làm minh chứng đánh giá mục tiêu.',
            ],
          },
        ],
      },
      {
        id: 'q6-2',
        heading: '6.2. Vì sao không nên sử dụng nhiều PT',
        blocks: [
          {
            type: 'list',
            items: [
              'Lệch mục tiêu: Biến PT thành mục đích trình diễn thay vì công cụ đạt yêu cầu cần đạt; gây quá tải, phân tán chú ý, HS xem cho vui mà sót trọng tâm.',
              'Giảm tích cực, tư duy, thực hành: Lạm dụng hiệu ứng, video, mô phỏng thay vật thật làm HS thụ động, thiếu trải nghiệm cầm nắm, đo, lắp đặc trưng môn Công nghệ.',
              'Phá vỡ nguyên tắc 3Đ, nhịp tiết học: Đưa dồn dập PT làm rời rạc hoạt động, tốn thời gian chuyển thiết bị, giảm hiệu quả nhận thức.',
              'Giảm tính khả thi, an toàn: Tăng chi phí, phụ thuộc điện, mạng, dễ sự cố kĩ thuật, khó triển khai nơi thiếu thiết bị.',
            ],
          },
        ],
      },
      {
        id: 'q6-3',
        heading: '6.3. Lựa chọn bài học và PTDH',
        blocks: [
          {
            type: 'paragraph',
            label: 'Bài học',
            text: '"Vẽ kĩ thuật", chủ đề "Thiết kế và công nghệ" (Công nghệ 10).',
          },
          {
            type: 'paragraph',
            label: 'Yêu cầu cần đạt',
            text: 'Vẽ được hình chiếu vuông góc vật thể đơn giản.',
          },
          { type: 'subheading', text: 'Ba loại phương tiện được lựa chọn' },
          {
            type: 'list',
            items: [
              'Vật mẫu chi tiết cơ khí có rãnh (mô hình truyền thống): HS cầm nắm, quan sát trực tiếp hình dạng ba chiều từ các hướng chiếu.',
              'Mô phỏng 3D phép chiếu vuông góc (phương tiện số): Trực quan hóa tia chiếu, mặt phẳng chiếu, cạnh khuất trên máy tính, máy chiếu.',
              'Bản vẽ mẫu, PHT_1 có khung bản vẽ (tài liệu ấn họa, phát tay truyền thống): Chuẩn hóa trình bày, lưu SP thực hành.',
            ],
          },
          {
            type: 'subheading',
            text: 'Hoạt động: Khám phá và thực hành vẽ hình chiếu vuông góc vật thể đơn giản',
          },
          { type: 'subheading', text: 'a. Mục tiêu' },
          {
            type: 'paragraph',
            text: 'Vẽ được hình chiếu vuông góc (đứng, bằng, cạnh) vật thể đơn giản đúng tiêu chuẩn bản VKT.',
          },
          { type: 'subheading', text: 'b. Nội dung' },
          {
            type: 'paragraph',
            text: 'GV dùng dạy học trực quan, thực hành theo mẫu, thảo luận nhóm nhỏ (4 HS) và chia sẻ cặp đôi:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'NVHT 1: GV giao vật mẫu (truyền thống) để nhóm HS xoay, quan sát ba hướng (trước, trên, trái), vẽ nháp ba hình chiếu dự đoán (vai trò: nhận diện hình dạng không gian trực tiếp).',
              'NVHT 2: GV chiếu mô phỏng 3D (phương tiện số), xoay vật thể, mở ba mặt phẳng chiếu để HS đối chiếu dự đoán, xác định nét liền đậm, nét đứt mảnh (vai trò: làm rõ quan hệ chiếu, cạnh khuất).',
              'NVHT 3: GV phát bản vẽ mẫu, PHT_1 (truyền thống); cá nhân HS đo vật mẫu, vẽ ba hình chiếu vào PHT_1, chia sẻ cặp đôi đối chiếu bản vẽ mẫu sửa lỗi (vai trò: chuẩn hóa nét vẽ, tạo SP đánh giá).',
            ],
          },
          { type: 'subheading', text: 'c. Sản phẩm' },
          {
            type: 'paragraph',
            text: 'Bản nháp dự đoán của nhóm; PHT_1 cá nhân vẽ đủ ba hình chiếu vuông góc, đúng vị trí, loại nét, kích thước.',
          },
          { type: 'subheading', text: 'd. Tổ chức thực hiện' },
          {
            type: 'list',
            items: [
              'B1: Giao NVHT. GV chia nhóm 4 HS, phát vật mẫu, bản vẽ mẫu, PHT_1, mở mô phỏng 3D, nêu bảng kiểm.',
              'B2: Thực hiện NVHT. HS quan sát vật mẫu, đối chiếu mô phỏng 3D, đo, vẽ trên PHT_1 như mục nội dung; GV hỗ trợ.',
              'B3: Báo cáo, thảo luận. Đại diện 2 nhóm chiếu PHT_1 đối chiếu mô phỏng 3D; lớp nhận xét vị trí hình chiếu, nét khuất.',
              'B4: Kết luận. GV chuẩn hóa quy tắc bố trí hình chiếu, loại nét, đánh giá SP bằng bảng kiểm.',
            ],
          },
          { type: 'subheading', text: 'e. Bảng kiểm' },
          {
            type: 'list',
            items: [
              'Hoàn thành vẽ ba hình chiếu vuông góc trên PHT_1 trong 20 phút.',
              'Bố trí đúng vị trí ba hình chiếu (đứng, bằng, cạnh) theo tiêu chuẩn.',
              'Thể hiện đúng 100% đường bao thấy (nét liền đậm) và cạnh khuất (nét đứt mảnh).',
              'Ghi đủ, đúng kích thước cơ bản (dài, rộng, cao) của vật mẫu.',
            ],
          },
        ],
      },
    ],
    mindMap: {
      id: 'm6',
      label: 'Câu 6. Tích hợp PTDH trong môn Công nghệ',
      children: [
        {
          id: 'm6-1',
          label: '6.1. 5 nguyên tắc tích hợp PTDH',
          children: [
            { id: 'm6-1-1', label: 'Tiếp cận hệ thống', detail: 'Chọn PT từ mục tiêu (YCCĐ), nội dung, NVHT và PP, KTDH thành chỉnh thể thống nhất.' },
            { id: 'm6-1-2', label: 'Phù hợp mục tiêu, nội dung', detail: 'PT là nguồn tri thức, giải quyết vấn đề sư phạm (trực quan, mô phỏng, rèn thao tác).' },
            { id: 'm6-1-3', label: 'Phối hợp PP, KT, HĐ học', detail: 'Gắn với PP tích cực để HS chủ động quan sát, tư duy, thao tác; tránh trình chiếu thụ động.' },
            { id: 'm6-1-4', label: 'Đa dạng & nguyên tắc 3Đ', detail: 'Kết hợp hài hòa truyền thống với số theo chức năng sư phạm; đúng lúc, đúng chỗ, đúng cường độ.' },
            { id: 'm6-1-5', label: 'Gắn kiểm tra, đánh giá', detail: 'PT hỗ trợ tạo SP học tập cụ thể làm minh chứng đánh giá mục tiêu.' },
          ],
        },
        {
          id: 'm6-2',
          label: '6.2. 4 lí do không dùng quá nhiều PT',
          children: [
            { id: 'm6-2-1', label: 'Lệch mục tiêu', detail: 'Biến PT thành trình diễn; quá tải, phân tán chú ý, xem cho vui mà sót trọng tâm.' },
            { id: 'm6-2-2', label: 'Giảm tích cực & thực hành', detail: 'Lạm dụng hiệu ứng/video/mô phỏng thay vật thật làm HS thụ động, thiếu trải nghiệm cầm/đo/lắp.' },
            { id: 'm6-2-3', label: 'Phá vỡ 3Đ & nhịp tiết học', detail: 'Đưa dồn dập làm rời rạc hoạt động, tốn thời gian chuyển thiết bị, giảm hiệu quả nhận thức.' },
            { id: 'm6-2-4', label: 'Giảm khả thi & an toàn', detail: 'Tăng chi phí, phụ thuộc điện/mạng, dễ sự cố kĩ thuật, khó triển khai nơi thiếu thiết bị.' },
          ],
        },
        {
          id: 'm6-3',
          label: '6.3. Vận dụng: Vẽ kĩ thuật (Công nghệ 10)',
          detail: 'Chủ đề "Thiết kế và công nghệ"; YCCĐ: vẽ hình chiếu vuông góc vật thể đơn giản.',
          children: [
            {
              id: 'm6-3-1',
              label: '3 PTDH được chọn',
              detail: '(1) Vật mẫu chi tiết cơ khí có rãnh (mô hình truyền thống): cầm nắm, quan sát 3D. (2) Mô phỏng 3D phép chiếu vuông góc (số): thấy tia chiếu, mặt phẳng chiếu, cạnh khuất. (3) Bản vẽ mẫu & PHT_1 có khung bản vẽ (ấn họa truyền thống): chuẩn hóa trình bày, lưu SP.',
            },
            {
              id: 'm6-3-2',
              label: '3 NVHT phối hợp',
              detail: 'NVHT 1: Xoay vật mẫu 3 hướng (trước, trên, trái), vẽ nháp dự đoán. NVHT 2: Chiếu mô phỏng 3D, mở 3 mặt phẳng đối chiếu, xác định nét liền đậm & nét đứt mảnh. NVHT 3: Đo vật mẫu, vẽ 3 hình chiếu vào PHT_1, cặp đôi đối chiếu bản vẽ mẫu sửa lỗi.',
            },
            {
              id: 'm6-3-3',
              label: 'Bảng kiểm (4 tiêu chí)',
              detail: 'Xong 3 hình chiếu trên PHT_1 trong 20 phút; đúng vị trí đứng/bằng/cạnh theo tiêu chuẩn; đúng 100% đường bao thấy (nét liền đậm) & cạnh khuất (nét đứt mảnh); ghi đủ, đúng kích thước dài/rộng/cao.',
            },
          ],
        },
      ],
    },
    flashcards: [
      {
        id: 'fc6-1',
        questionId: 6,
        sectionLabel: '6.1. Nguyên tắc tích hợp',
        front: 'Kể tên và nêu cốt lõi 5 nguyên tắc tích hợp PTDH trong thiết kế một bài học.',
        back: '1. Tiếp cận hệ thống: chọn PT từ mục tiêu, nội dung, NVHT, PP, KTDH thành chỉnh thể thống nhất.\n2. Phù hợp mục tiêu, nội dung: PT là nguồn tri thức, giải quyết vấn đề sư phạm.\n3. Phối hợp PP, KT, hoạt động học: gắn PP tích cực, tránh trình chiếu thụ động.\n4. Phối hợp đa dạng & nguyên tắc 3Đ: kết hợp truyền thống–số, đúng lúc/chỗ/cường độ.\n5. Gắn kiểm tra, đánh giá: hỗ trợ tạo SP học tập cụ thể làm minh chứng.',
      },
      {
        id: 'fc6-2',
        questionId: 6,
        sectionLabel: '6.2. Không dùng nhiều PT',
        front: 'Vì sao không nên sử dụng quá nhiều PTDH trong một tiết học? (4 lí do)',
        back: '1. Lệch mục tiêu: biến PT thành trình diễn, quá tải, phân tán chú ý, sót trọng tâm.\n2. Giảm tích cực, tư duy, thực hành: lạm dụng video/mô phỏng thay vật thật làm HS thụ động, thiếu cầm/đo/lắp.\n3. Phá vỡ nguyên tắc 3Đ, nhịp tiết học: đưa dồn dập làm rời rạc, tốn thời gian chuyển thiết bị.\n4. Giảm tính khả thi, an toàn: tăng chi phí, phụ thuộc điện/mạng, dễ sự cố kĩ thuật.',
      },
      {
        id: 'fc6-3',
        questionId: 6,
        sectionLabel: '6.3. Bài học & YCCĐ',
        front: 'Bài học vận dụng ở Câu 6 là gì, thuộc chủ đề/lớp nào và có YCCĐ gì?',
        back: '• Bài học: "Vẽ kĩ thuật", chủ đề "Thiết kế và công nghệ" (Công nghệ 10).\n• YCCĐ: Vẽ được hình chiếu vuông góc vật thể đơn giản (đứng, bằng, cạnh đúng tiêu chuẩn bản VKT).',
      },
      {
        id: 'fc6-4',
        questionId: 6,
        sectionLabel: '6.3. Ba loại PTDH',
        front: 'Nêu 3 loại PTDH được chọn cho bài Vẽ kĩ thuật và vai trò sư phạm của từng loại.',
        back: '1. Vật mẫu chi tiết cơ khí có rãnh (mô hình truyền thống): HS cầm nắm, quan sát trực tiếp hình dạng 3D từ các hướng chiếu.\n2. Mô phỏng 3D phép chiếu vuông góc (PT số): trực quan hóa tia chiếu, mặt phẳng chiếu, cạnh khuất.\n3. Bản vẽ mẫu, PHT_1 có khung bản vẽ (ấn họa truyền thống): chuẩn hóa trình bày, lưu SP thực hành.',
      },
      {
        id: 'fc6-5',
        questionId: 6,
        sectionLabel: '6.3. Ba NVHT',
        front: 'Trình bày 3 NVHT phối hợp 3 loại PTDH trong hoạt động vẽ hình chiếu vuông góc.',
        back: '• NVHT 1 (Vật mẫu): nhóm 4 HS xoay quan sát 3 hướng (trước, trên, trái), vẽ nháp 3 hình chiếu dự đoán.\n• NVHT 2 (Mô phỏng 3D): GV xoay vật thể, mở 3 mặt phẳng chiếu để HS đối chiếu dự đoán, xác định nét liền đậm & nét đứt mảnh.\n• NVHT 3 (Bản vẽ mẫu & PHT_1): cá nhân đo vật mẫu, vẽ 3 hình chiếu vào PHT_1, chia sẻ cặp đôi đối chiếu bản vẽ mẫu sửa lỗi.',
      },
      {
        id: 'fc6-6',
        questionId: 6,
        sectionLabel: '6.3. Tổ chức thực hiện',
        front: 'Nêu 4 bước tổ chức thực hiện (B1–B4) của hoạt động vẽ hình chiếu vuông góc.',
        back: '• B1 (Giao NVHT): chia nhóm 4 HS, phát vật mẫu, bản vẽ mẫu, PHT_1, mở mô phỏng 3D, nêu bảng kiểm.\n• B2 (Thực hiện): quan sát vật mẫu, đối chiếu mô phỏng 3D, đo & vẽ PHT_1; GV hỗ trợ.\n• B3 (Báo cáo, thảo luận): đại diện 2 nhóm chiếu PHT_1 đối chiếu mô phỏng 3D; lớp nhận xét vị trí hình chiếu, nét khuất.\n• B4 (Kết luận): GV chuẩn hóa quy tắc bố trí hình chiếu, loại nét, đánh giá SP bằng bảng kiểm.',
      },
      {
        id: 'fc6-7',
        questionId: 6,
        sectionLabel: '6.3. Bảng kiểm',
        front: 'Nêu 4 tiêu chí bảng kiểm của bài Vẽ hình chiếu vuông góc vật thể đơn giản.',
        back: '1. Hoàn thành vẽ 3 hình chiếu vuông góc trên PHT_1 trong 20 phút.\n2. Bố trí đúng vị trí 3 hình chiếu (đứng, bằng, cạnh) theo tiêu chuẩn.\n3. Thể hiện đúng 100% đường bao thấy (nét liền đậm) và cạnh khuất (nét đứt mảnh).\n4. Ghi đủ, đúng kích thước cơ bản (dài, rộng, cao) của vật mẫu.',
      },
      {
        id: 'fc6-8',
        questionId: 6,
        sectionLabel: '6.1. Tiếp cận hệ thống',
        front: 'Trong nguyên tắc tích hợp PTDH, "Tiếp cận hệ thống" và "Gắn kiểm tra, đánh giá" có nghĩa là gì?',
        back: '• Tiếp cận hệ thống: chọn PTDH xuất phát từ mục tiêu (YCCĐ), nội dung, NVHT và phương pháp, kĩ thuật dạy học tạo thành chỉnh thể thống nhất.\n• Gắn kiểm tra, đánh giá: phương tiện hỗ trợ tạo sản phẩm học tập cụ thể làm minh chứng đánh giá mục tiêu.',
      },
    ],
  },
];

export const ALL_FLASHCARDS = QUESTIONS.flatMap((q) => q.flashcards);
