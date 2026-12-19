import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-synthesis-small-caps'] }, browserslist: 'chrome 96' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis-small-caps: auto(1px);
        }
      `,
      column: 30,
      endColumn: 39,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis-small-caps.auto',
        '"auto()" function specified as font-synthesis-small-caps',
        'Chrome 96',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps',
      ),
    },
  ],
});
