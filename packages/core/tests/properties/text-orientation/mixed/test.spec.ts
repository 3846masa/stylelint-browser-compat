import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 47' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-orientation: mixed(1px);
        }
      `,
      column: 21,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-orientation.mixed',
        '"mixed()" function specified as text-orientation',
        'Chrome 47',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation',
      ),
    },
  ],
});
