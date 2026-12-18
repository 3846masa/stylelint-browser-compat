import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.box-decoration-break'] }, browserslist: 'chrome 129' }],
  reject: [
    {
      code: stripIndent`
        #id {
          box-decoration-break: slice(1px);
        }
      `,
      column: 25,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.box-decoration-break.slice',
        '"slice()" function specified as box-decoration-break',
        'Chrome 129',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break',
      ),
    },
  ],
});
