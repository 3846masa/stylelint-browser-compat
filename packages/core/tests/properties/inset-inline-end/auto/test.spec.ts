import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.inset-inline-end'] }, browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-inline-end: auto(1px);
        }
      `,
      column: 21,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.inset-inline-end.auto',
        '"auto()" function specified as inset-inline-end',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-end',
      ),
    },
  ],
});
