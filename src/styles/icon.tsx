import { createIcon } from "@chakra-ui/icon";

export const Chat_icon = createIcon({
  displayName: "Chat_icon",
  viewBox: "0 0 34 34",
  path: [
    <path
      d="M14.1666 21.2507L9.80997 25.6617C9.20228 26.277 8.89843 26.5847 8.63727 26.6063C8.41069 26.6252 8.18884 26.5341 8.04086 26.3615C7.87029 26.1625 7.87029 25.7301 7.87029 24.8653V22.6554C7.87029 21.8796 7.23494 21.3182 6.46729 21.2058V21.2058C4.60939 20.9336 3.15027 19.4745 2.87813 17.6166C2.83325 17.3103 2.83325 16.9447 2.83325 16.2136V9.63399C2.83325 7.25376 2.83325 6.06365 3.29647 5.15452C3.70394 4.35484 4.3541 3.70467 5.15379 3.29721C6.06292 2.83398 7.25303 2.83398 9.63325 2.83398H20.1166C22.4968 2.83398 23.6869 2.83398 24.596 3.29721C25.3957 3.70467 26.0459 4.35484 26.4534 5.15452C26.9166 6.06365 26.9166 7.25376 26.9166 9.63398V15.584M26.9166 31.1673L23.8333 29.0237C23.3999 28.7224 23.1832 28.5717 22.9474 28.4649C22.738 28.3701 22.518 28.3011 22.292 28.2595C22.0374 28.2126 21.7734 28.2126 21.2456 28.2126H18.6999C17.1131 28.2126 16.3197 28.2126 15.7136 27.9037C15.1805 27.6321 14.747 27.1987 14.4754 26.6655C14.1666 26.0594 14.1666 25.266 14.1666 23.6792V20.1173C14.1666 18.5305 14.1666 17.7371 14.4754 17.131C14.747 16.5979 15.1805 16.1644 15.7136 15.8928C16.3197 15.584 17.1131 15.584 18.6999 15.584H26.6333C28.2201 15.584 29.0135 15.584 29.6196 15.8928C30.1527 16.1644 30.5861 16.5979 30.8578 17.131C31.1666 17.7371 31.1666 18.5305 31.1666 20.1173V23.9626C31.1666 25.2827 31.1666 25.9428 30.9509 26.4635C30.6633 27.1577 30.1118 27.7093 29.4175 27.9969C28.8968 28.2126 28.2368 28.2126 26.9166 28.2126V31.1673Z"
      strokeWidth="2" // Adjust the stroke width here
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
  ],
  defaultProps: {
    fill: "none",
    stroke: "white",
  },
});

export const Send_icon = createIcon({
  displayName: "Send_icon",
  viewBox: "0 0 18 18",
  path: [
    <g clipPath="url(#clip0)">
      <path
        d="M7.87464 10.1251L15.7496 2.25013M7.97033 10.3712L9.94141 15.4397C10.1151 15.8862 10.2019 16.1094 10.327 16.1746C10.4354 16.2311 10.5646 16.2312 10.6731 16.1748C10.7983 16.1098 10.8854 15.8866 11.0596 15.4403L16.0023 2.77453C16.1595 2.37164 16.2382 2.1702 16.1951 2.04148C16.1578 1.92969 16.0701 1.84197 15.9583 1.80462C15.8296 1.76162 15.6281 1.84023 15.2252 1.99746L2.55943 6.94021C2.11313 7.11438 1.88997 7.20146 1.82494 7.32664C1.76857 7.43516 1.76864 7.56434 1.82515 7.67279C1.89033 7.7979 2.11358 7.88472 2.56009 8.05836L7.62859 10.0294C7.71923 10.0647 7.76455 10.0823 7.80271 10.1095C7.83653 10.1337 7.86611 10.1632 7.89024 10.1971C7.91746 10.2352 7.93508 10.2805 7.97033 10.3712Z"
        strokeWidth="1.8" // Adjust the stroke width here
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>,
  ],
  defaultProps: {
    fill: "none",
    stroke: "iconColor",
    opacity: "0.5",
  },
});

export const Loading = ({
  color1,
  color2,
  bgColor,
}: {
  color1: string;
  color2: string;
  bgColor: string;
}) =>
  createIcon({
    displayName: "Loading",
    viewBox: "0 0 280 150",
    path: [
      <rect
        width="280"
        x="0"
        y="0"
        height="100%"
        fill={bgColor}
        rx="60"
        ry="60"
      ></rect>,
      <circle cx="80" cy="75" r="10" fill="white" id="circle1">
        <animate
          attributeName="fill"
          values={`${color1};${color2};${color1}`}
          keyTimes="0;0.5;1"
          dur="0.9s"
          repeatCount="indefinite"
          begin="0s"
        />
        <animate
          attributeName="r"
          values="10;20;10"
          keyTimes="0;0.5;1"
          dur="0.9s"
          repeatCount="indefinite"
          begin="0s"
        />
      </circle>,
      <circle cx="140" cy="75" r="10" fill="white" id="circle2">
        <animate
          attributeName="fill"
          values={`${color1};${color2};${color1}`}
          keyTimes="0;0.5;1"
          dur="0.9s"
          repeatCount="indefinite"
          begin="0.2s"
        />
        <animate
          attributeName="r"
          values="10;20;10"
          keyTimes="0;0.5;1"
          dur="0.9s"
          repeatCount="indefinite"
          begin="0.2s"
        />
      </circle>,
      <circle cx="200" cy="75" r="10" fill="white" id="circle3">
        <animate
          attributeName="fill"
          values={`${color1};${color2};${color1}`}
          keyTimes="0;0.5;1"
          dur="0.9s"
          repeatCount="indefinite"
          begin="0.4s"
        />
        <animate
          attributeName="r"
          values="10;20;10"
          keyTimes="0;0.5;1"
          dur="0.9s"
          repeatCount="indefinite"
          begin="0.4s"
        />
      </circle>,
    ],
    defaultProps: {
      fill: "none",
    },
  });

export const CopyIcon = createIcon({
  displayName: "CopyIcon",
  viewBox: "0 0 24 24",
  path: [
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />,
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />,
  ],
  defaultProps: {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
});
